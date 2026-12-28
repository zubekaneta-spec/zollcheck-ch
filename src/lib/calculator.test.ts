import { describe, expect, it } from 'vitest'
import {
  calculateDhlExpressFee,
  calculateImportCosts,
  calculateSwissPostFee,
  convertToChf,
  DEFAULT_EXCHANGE_RATES,
  DE_MINIMIS_CIF_REDUCED_TAXED,
  DE_MINIMIS_CIF_REDUCED_WAIVED,
  DE_MINIMIS_CIF_STANDARD_TAXED,
  DE_MINIMIS_CIF_STANDARD_WAIVED,
  type CalculatorInput,
} from './calculator'

function baseInput(overrides: Partial<CalculatorInput> = {}): CalculatorInput {
  return {
    goodsValue: 100,
    shippingCost: 0,
    currency: 'CHF',
    exchangeRates: DEFAULT_EXCHANGE_RATES,
    vatCategory: 'standard',
    productType: 'industrial',
    origin: 'EU',
    ...overrides,
  }
}

describe('VAT 8.1% and 2.6%', () => {
  it('charges 8.1% standard VAT on CIF value above the de minimis', () => {
    const result = calculateImportCosts(baseInput({ goodsValue: 100 }))
    expect(result.vatRate).toBe(0.081)
    expect(result.vatRawChf).toBeCloseTo(8.1, 10)
    expect(result.vatChf).toBe(8.1)
    expect(result.vatWaived).toBe(false)
  })

  it('charges 2.6% reduced VAT for books, food, and medicines', () => {
    const result = calculateImportCosts(
      baseInput({ goodsValue: 200, vatCategory: 'reduced' }),
    )
    expect(result.vatRate).toBe(0.026)
    expect(result.vatRawChf).toBeCloseTo(5.2, 10)
    expect(result.vatChf).toBe(5.2)
    expect(result.vatWaived).toBe(false)
  })

  it('includes shipping in the CIF VAT base', () => {
    const result = calculateImportCosts(
      baseInput({ goodsValue: 80, shippingCost: 20 }),
    )
    expect(result.cifValueChf).toBe(100)
    expect(result.vatChf).toBe(8.1)
  })
})

describe('BAZG CHF 5 VAT de minimis boundaries', () => {
  it('waives VAT at CHF 61.72 CIF and 8.1%', () => {
    const result = calculateImportCosts(
      baseInput({ goodsValue: DE_MINIMIS_CIF_STANDARD_WAIVED }),
    )
    expect(result.cifValueChf).toBe(61.72)
    expect(result.vatRawChf).toBeLessThan(5)
    expect(result.vatChf).toBe(0)
    expect(result.vatWaived).toBe(true)
    expect(result.dutyAndVatFree).toBe(true)
  })

  it('taxes VAT at CHF 61.75 CIF and 8.1%', () => {
    const result = calculateImportCosts(
      baseInput({ goodsValue: DE_MINIMIS_CIF_STANDARD_TAXED }),
    )
    expect(result.cifValueChf).toBe(61.75)
    expect(result.vatRawChf).toBeGreaterThanOrEqual(5)
    expect(result.vatWaived).toBe(false)
    expect(result.vatChf).toBe(5)
    expect(result.dutyAndVatFree).toBe(false)
  })

  it('waives VAT at CHF 192.30 CIF and 2.6%', () => {
    const result = calculateImportCosts(
      baseInput({
        goodsValue: DE_MINIMIS_CIF_REDUCED_WAIVED,
        vatCategory: 'reduced',
      }),
    )
    expect(result.cifValueChf).toBe(192.3)
    expect(result.vatRawChf).toBeLessThan(5)
    expect(result.vatChf).toBe(0)
    expect(result.vatWaived).toBe(true)
  })

  it('taxes VAT at CHF 192.35 CIF and 2.6%', () => {
    const result = calculateImportCosts(
      baseInput({
        goodsValue: DE_MINIMIS_CIF_REDUCED_TAXED,
        vatCategory: 'reduced',
      }),
    )
    expect(result.cifValueChf).toBe(192.35)
    expect(result.vatRawChf).toBeGreaterThanOrEqual(5)
    expect(result.vatWaived).toBe(false)
    expect(result.vatChf).toBe(5)
  })

  it('sets carrier fees to CHF 0 when VAT is waived', () => {
    const result = calculateImportCosts(baseInput({ goodsValue: 50 }))
    expect(result.vatWaived).toBe(true)
    for (const carrier of result.carriers) {
      expect(carrier.feeChf).toBe(0)
    }
  })
})

describe('Swiss Post clearance fees', () => {
  it('adds 3% of CIF value to the EU base fee', () => {
    expect(calculateSwissPostFee(100, 'EU', false)).toBe(16)
    const result = calculateImportCosts(baseInput({ goodsValue: 100, origin: 'EU' }))
    const post = result.carriers.find((carrier) => carrier.id === 'swiss-post')
    expect(post?.feeChf).toBe(16)
  })

  it('uses the non-EU base fee of CHF 16 plus 3%', () => {
    expect(calculateSwissPostFee(100, 'Non-EU', false)).toBe(19)
  })

  it('caps the Swiss Post fee at CHF 70', () => {
    expect(calculateSwissPostFee(2000, 'EU', false)).toBe(70)
    expect(calculateSwissPostFee(2000, 'Non-EU', false)).toBe(70)
    const result = calculateImportCosts(
      baseInput({ goodsValue: 2000, origin: 'EU' }),
    )
    const post = result.carriers.find((carrier) => carrier.id === 'swiss-post')
    expect(post?.feeChf).toBe(70)
  })
})

describe('DHL Express CH fees', () => {
  it('charges the CHF 19 minimum when 2% of VAT outlay is lower', () => {
    expect(calculateDhlExpressFee(8.1, 0, false)).toBe(19)
    const result = calculateImportCosts(baseInput({ goodsValue: 100 }))
    const dhl = result.carriers.find((carrier) => carrier.id === 'dhl-express')
    expect(dhl?.feeChf).toBe(19)
  })

  it('charges 2% of customs/VAT outlay when that exceeds CHF 19', () => {
    expect(calculateDhlExpressFee(1620, 0, false)).toBe(32.4)
    const result = calculateImportCosts(baseInput({ goodsValue: 20000 }))
    const dhl = result.carriers.find((carrier) => carrier.id === 'dhl-express')
    expect(dhl?.feeChf).toBe(32.4)
  })

  it('charges CHF 0 below the VAT de minimis', () => {
    expect(calculateDhlExpressFee(0, 0, true)).toBe(0)
  })
})

describe('currency conversion', () => {
  it('converts EUR, USD, and GBP with the editable CHF rates', () => {
    expect(convertToChf(100, 'EUR', DEFAULT_EXCHANGE_RATES)).toBe(92.3)
    expect(convertToChf(100, 'USD', DEFAULT_EXCHANGE_RATES)).toBe(86.5)
    expect(convertToChf(100, 'GBP', DEFAULT_EXCHANGE_RATES)).toBe(110.4)
    expect(convertToChf(100, 'CHF', DEFAULT_EXCHANGE_RATES)).toBe(100)
  })

  it('applies a custom exchange rate before VAT', () => {
    const result = calculateImportCosts(
      baseInput({
        goodsValue: 100,
        currency: 'EUR',
        exchangeRates: { ...DEFAULT_EXCHANGE_RATES, EUR: 0.95 },
      }),
    )
    expect(result.goodsValueChf).toBe(95)
    expect(result.vatChf).toBe(7.7)
  })
})

describe('agricultural warning and industrial duty', () => {
  it('sets industrial duty to CHF 0 since 1 January 2024', () => {
    const result = calculateImportCosts(
      baseInput({ goodsValue: 250, productType: 'industrial' }),
    )
    expect(result.dutyChf).toBe(0)
    expect(result.dutyWaived).toBe(true)
    expect(result.agriculturalWarning).toBe(false)
  })

  it('flags agricultural goods because weight-based tariffs still apply', () => {
    const result = calculateImportCosts(
      baseInput({ goodsValue: 250, productType: 'agricultural' }),
    )
    expect(result.agriculturalWarning).toBe(true)
    expect(result.dutyWaived).toBe(false)
    expect(result.dutyAndVatFree).toBe(false)
  })
})

describe('landed cost and courier estimates', () => {
  it('computes total landed cost and effective markup for each carrier', () => {
    const result = calculateImportCosts(
      baseInput({ goodsValue: 100, shippingCost: 10, origin: 'EU' }),
    )
    const post = result.carriers.find((carrier) => carrier.id === 'swiss-post')
    expect(result.cifValueChf).toBe(110)
    expect(result.vatChf).toBe(8.91)
    expect(post?.feeChf).toBe(16.3)
    expect(post?.landedCostChf).toBe(135.21)
    expect(post?.markupPercent).toBe(35.21)
  })

  it('labels DPD / UPS / FedEx fees as a CHF 20–25 estimate', () => {
    const result = calculateImportCosts(baseInput({ goodsValue: 100 }))
    const courier = result.carriers.find(
      (carrier) => carrier.id === 'courier-estimate',
    )
    expect(courier?.isEstimate).toBe(true)
    expect(courier?.feeMinChf).toBe(20)
    expect(courier?.feeMaxChf).toBe(25)
    expect(courier?.feeChf).toBe(22.5)
  })
})
