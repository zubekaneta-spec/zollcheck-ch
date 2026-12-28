export type Currency = 'CHF' | 'EUR' | 'USD' | 'GBP'
export type VatCategory = 'standard' | 'reduced'
export type ProductType = 'industrial' | 'agricultural'
export type Origin = 'EU' | 'Non-EU'
export type CarrierId = 'swiss-post' | 'dhl-express' | 'courier-estimate'

export type ExchangeRates = Record<Currency, number>

export interface CalculatorInput {
  goodsValue: number
  shippingCost: number
  currency: Currency
  exchangeRates: ExchangeRates
  vatCategory: VatCategory
  productType: ProductType
  origin: Origin
}

export interface CarrierQuote {
  id: CarrierId
  feeChf: number
  feeMinChf: number
  feeMaxChf: number
  isEstimate: boolean
  landedCostChf: number
  markupPercent: number
}

export interface CalculationResult {
  goodsValueChf: number
  shippingCostChf: number
  cifValueChf: number
  vatRate: number
  vatRawChf: number
  vatChf: number
  vatWaived: boolean
  dutyChf: number
  dutyWaived: boolean
  agriculturalWarning: boolean
  dutyAndVatFree: boolean
  deMinimisThresholdChf: number
  carriers: CarrierQuote[]
  cheapestCarrierId: CarrierId
  savingsTip: boolean
}

export const VAT_RATE_STANDARD = 0.081
export const VAT_RATE_REDUCED = 0.026
export const VAT_DE_MINIMIS_CHF = 5

/** CIF values used in tests and UI copy for the CHF 5 VAT rule. */
export const DE_MINIMIS_CIF_STANDARD_WAIVED = 61.72
export const DE_MINIMIS_CIF_STANDARD_TAXED = 61.75
export const DE_MINIMIS_CIF_REDUCED_WAIVED = 192.3
export const DE_MINIMIS_CIF_REDUCED_TAXED = 192.35

export const SWISS_POST_BASE_EU = 13
export const SWISS_POST_BASE_NON_EU = 16
export const SWISS_POST_VALUE_RATE = 0.03
export const SWISS_POST_FEE_CAP = 70

export const DHL_BASE_FEE = 19
export const DHL_OUTLAY_RATE = 0.02

export const COURIER_ESTIMATE_MIN = 20
export const COURIER_ESTIMATE_MAX = 25
export const COURIER_ESTIMATE_TYPICAL = 22.5

export const DEFAULT_EXCHANGE_RATES: ExchangeRates = {
  CHF: 1,
  EUR: 0.923,
  USD: 0.865,
  GBP: 1.104,
}

export function roundChf(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function vatRateFor(category: VatCategory): number {
  return category === 'reduced' ? VAT_RATE_REDUCED : VAT_RATE_STANDARD
}

export function deMinimisCifThreshold(category: VatCategory): number {
  return category === 'reduced'
    ? DE_MINIMIS_CIF_REDUCED_WAIVED
    : DE_MINIMIS_CIF_STANDARD_WAIVED
}

export function convertToChf(
  amount: number,
  currency: Currency,
  rates: ExchangeRates,
): number {
  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0
  const rate = rates[currency]
  if (!Number.isFinite(rate) || rate <= 0) {
    return 0
  }
  return roundChf(safeAmount * rate)
}

export function calculateSwissPostFee(
  cifValueChf: number,
  origin: Origin,
  vatWaived: boolean,
): number {
  if (vatWaived) {
    return 0
  }
  const base = origin === 'EU' ? SWISS_POST_BASE_EU : SWISS_POST_BASE_NON_EU
  const uncapped = base + cifValueChf * SWISS_POST_VALUE_RATE
  return roundChf(Math.min(SWISS_POST_FEE_CAP, uncapped))
}

export function calculateDhlExpressFee(
  vatChf: number,
  dutyChf: number,
  vatWaived: boolean,
): number {
  if (vatWaived) {
    return 0
  }
  const outlay = vatChf + dutyChf
  return roundChf(Math.max(DHL_BASE_FEE, outlay * DHL_OUTLAY_RATE))
}

function markupPercent(landedCostChf: number, goodsValueChf: number): number {
  if (goodsValueChf <= 0) {
    return 0
  }
  return roundChf(((landedCostChf - goodsValueChf) / goodsValueChf) * 100)
}

function quoteCarrier(
  id: CarrierId,
  feeChf: number,
  feeMinChf: number,
  feeMaxChf: number,
  isEstimate: boolean,
  goodsValueChf: number,
  shippingCostChf: number,
  dutyChf: number,
  vatChf: number,
): CarrierQuote {
  const landedCostChf = roundChf(
    goodsValueChf + shippingCostChf + dutyChf + vatChf + feeChf,
  )
  return {
    id,
    feeChf,
    feeMinChf,
    feeMaxChf,
    isEstimate,
    landedCostChf,
    markupPercent: markupPercent(landedCostChf, goodsValueChf),
  }
}

export function calculateImportCosts(input: CalculatorInput): CalculationResult {
  const goodsValueChf = convertToChf(
    input.goodsValue,
    input.currency,
    input.exchangeRates,
  )
  const shippingCostChf = convertToChf(
    input.shippingCost,
    input.currency,
    input.exchangeRates,
  )
  const cifValueChf = roundChf(goodsValueChf + shippingCostChf)
  const vatRate = vatRateFor(input.vatCategory)
  const vatRawChf = cifValueChf * vatRate
  const vatWaived = vatRawChf < VAT_DE_MINIMIS_CHF
  const vatChf = vatWaived ? 0 : roundChf(vatRawChf)

  const agriculturalWarning = input.productType === 'agricultural'
  const dutyChf = 0
  const dutyWaived = input.productType === 'industrial'
  const dutyAndVatFree = vatWaived && input.productType === 'industrial'

  const postFee = calculateSwissPostFee(cifValueChf, input.origin, vatWaived)
  const dhlFee = calculateDhlExpressFee(vatChf, dutyChf, vatWaived)
  const courierFee = vatWaived ? 0 : COURIER_ESTIMATE_TYPICAL
  const courierMin = vatWaived ? 0 : COURIER_ESTIMATE_MIN
  const courierMax = vatWaived ? 0 : COURIER_ESTIMATE_MAX

  const carriers: CarrierQuote[] = [
    quoteCarrier(
      'swiss-post',
      postFee,
      postFee,
      postFee,
      false,
      goodsValueChf,
      shippingCostChf,
      dutyChf,
      vatChf,
    ),
    quoteCarrier(
      'dhl-express',
      dhlFee,
      dhlFee,
      dhlFee,
      false,
      goodsValueChf,
      shippingCostChf,
      dutyChf,
      vatChf,
    ),
    quoteCarrier(
      'courier-estimate',
      courierFee,
      courierMin,
      courierMax,
      true,
      goodsValueChf,
      shippingCostChf,
      dutyChf,
      vatChf,
    ),
  ]

  const cheapest = carriers.reduce((best, current) =>
    current.feeChf < best.feeChf ? current : best,
  )

  const maxFee = Math.max(...carriers.map((carrier) => carrier.feeMaxChf))
  const savingsTip = !vatWaived && maxFee >= 16

  return {
    goodsValueChf,
    shippingCostChf,
    cifValueChf,
    vatRate,
    vatRawChf,
    vatChf,
    vatWaived,
    dutyChf,
    dutyWaived,
    agriculturalWarning,
    dutyAndVatFree,
    deMinimisThresholdChf: deMinimisCifThreshold(input.vatCategory),
    carriers,
    cheapestCarrierId: cheapest.id,
    savingsTip,
  }
}
