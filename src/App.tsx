import { useEffect, useMemo, useState } from 'react'
import { PAYHIP_PRO_URL } from './config'
import {
  calculateImportCosts,
  DEFAULT_EXCHANGE_RATES,
  type Currency,
  type ExchangeRates,
  type Origin,
  type ProductType,
  type VatCategory,
} from './lib/calculator'
import { formatChf, formatPercent, parseAmount } from './lib/format'
import { copy, type Lang } from './lib/i18n'

const CURRENCIES: Currency[] = ['CHF', 'EUR', 'USD', 'GBP']
const LANG_KEY = 'zollcheck-ch-lang'

function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_KEY)
    return stored === 'en' ? 'en' : 'de'
  } catch {
    return 'de'
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readStoredLang)
  const [goodsValue, setGoodsValue] = useState('89.00')
  const [shippingCost, setShippingCost] = useState('9.90')
  const [currency, setCurrency] = useState<Currency>('EUR')
  const [rates, setRates] = useState<ExchangeRates>(DEFAULT_EXCHANGE_RATES)
  const [vatCategory, setVatCategory] = useState<VatCategory>('standard')
  const [productType, setProductType] = useState<ProductType>('industrial')
  const [origin, setOrigin] = useState<Origin>('EU')
  const [proOpen, setProOpen] = useState(false)

  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = t.htmlLang
    document.title = t.documentTitle
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* ignore quota / private mode */
    }
  }, [lang, t.documentTitle, t.htmlLang])

  useEffect(() => {
    if (!proOpen) {
      return
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setProOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [proOpen])

  const result = useMemo(
    () =>
      calculateImportCosts({
        goodsValue: parseAmount(goodsValue),
        shippingCost: parseAmount(shippingCost),
        currency,
        exchangeRates: rates,
        vatCategory,
        productType,
        origin,
      }),
    [goodsValue, shippingCost, currency, rates, vatCategory, productType, origin],
  )

  function updateRate(code: Currency, raw: string) {
    const next = parseAmount(raw)
    setRates((current) => ({
      ...current,
      [code]: next > 0 ? next : current[code],
    }))
  }

  function openPro() {
    if (PAYHIP_PRO_URL) {
      window.open(PAYHIP_PRO_URL, '_blank', 'noopener,noreferrer')
      return
    }
    setProOpen(true)
  }

  const carrierCopy = {
    'swiss-post': { name: t.postName, detail: t.postDetail },
    'dhl-express': { name: t.dhlName, detail: t.dhlDetail },
    'courier-estimate': { name: t.courierName, detail: t.courierDetail },
  } as const

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            +
          </span>
          <div>
            <strong>ZollCheck CH</strong>
            <span>{t.brandTag}</span>
          </div>
        </div>
        <div className="lang-switch" role="group" aria-label="Language">
          <button
            type="button"
            className={lang === 'de' ? 'active' : ''}
            onClick={() => setLang('de')}
          >
            {t.langDe}
          </button>
          <button
            type="button"
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
          >
            {t.langEn}
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <p className="kicker">{t.heroKicker}</p>
          <h1>{t.heroTitle}</h1>
          <p className="lead">{t.heroLead}</p>
        </section>

        <section className="calc-grid">
          <form className="card form-card" onSubmit={(event) => event.preventDefault()}>
            <h2>{t.formTitle}</h2>
            <div className="field-row">
              <label>
                {t.goodsValue}
                <input
                  inputMode="decimal"
                  value={goodsValue}
                  onChange={(event) => setGoodsValue(event.target.value)}
                />
              </label>
              <label>
                {t.shippingCost}
                <input
                  inputMode="decimal"
                  value={shippingCost}
                  onChange={(event) => setShippingCost(event.target.value)}
                />
              </label>
            </div>

            <fieldset>
              <legend>{t.currency}</legend>
              <div className="chip-row">
                {CURRENCIES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={currency === code ? 'chip active' : 'chip'}
                    onClick={() => setCurrency(code)}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="rates">
              <p>{t.ratesTitle}</p>
              <div className="rate-grid">
                {(['EUR', 'USD', 'GBP'] as const).map((code) => (
                  <label key={code}>
                    {t.rateFor(code)}
                    <input
                      inputMode="decimal"
                      value={String(rates[code])}
                      onChange={(event) => updateRate(code, event.target.value)}
                    />
                  </label>
                ))}
              </div>
            </div>

            <label>
              {t.vatCategory}
              <select
                value={vatCategory}
                onChange={(event) =>
                  setVatCategory(event.target.value as VatCategory)
                }
              >
                <option value="standard">{t.vatStandard}</option>
                <option value="reduced">{t.vatReduced}</option>
              </select>
            </label>

            <label>
              {t.productType}
              <select
                value={productType}
                onChange={(event) =>
                  setProductType(event.target.value as ProductType)
                }
              >
                <option value="industrial">{t.industrial}</option>
                <option value="agricultural">{t.agricultural}</option>
              </select>
            </label>

            <fieldset>
              <legend>{t.origin}</legend>
              <div className="chip-row">
                <button
                  type="button"
                  className={origin === 'EU' ? 'chip active' : 'chip'}
                  onClick={() => setOrigin('EU')}
                >
                  {t.originEu}
                </button>
                <button
                  type="button"
                  className={origin === 'Non-EU' ? 'chip active' : 'chip'}
                  onClick={() => setOrigin('Non-EU')}
                >
                  {t.originNonEu}
                </button>
              </div>
            </fieldset>
          </form>

          <div className="results-stack">
            <section className="card">
              <h2>{t.resultsTitle}</h2>
              <dl className="metrics">
                <div>
                  <dt>{t.cifLabel}</dt>
                  <dd>{formatChf(result.cifValueChf, lang)}</dd>
                </div>
                <div>
                  <dt>{t.dutyLabel}</dt>
                  <dd>
                    {result.agriculturalWarning
                      ? t.dutyAgricultural
                      : t.dutyFreeIndustrial}
                  </dd>
                </div>
                <div>
                  <dt>{t.vatLabel}</dt>
                  <dd>
                    {result.vatWaived
                      ? t.vatWaived
                      : formatChf(result.vatChf, lang)}
                  </dd>
                </div>
              </dl>

              {result.dutyAndVatFree ? (
                <div className="banner banner-free">
                  <strong>{t.freeBannerTitle}</strong>
                  <p>{t.freeBannerBody}</p>
                </div>
              ) : result.vatWaived && result.agriculturalWarning ? (
                <div className="banner banner-warn">
                  <strong>{t.agriVatWaivedTitle}</strong>
                  <p>{t.agriVatWaivedBody}</p>
                </div>
              ) : (
                <div className="banner banner-taxed">
                  <strong>{t.taxedBannerTitle}</strong>
                  <p>{t.taxedBannerBody}</p>
                </div>
              )}

              {result.agriculturalWarning ? (
                <div className="banner banner-warn">
                  <strong>{t.agriTitle}</strong>
                  <p>{t.agriBody}</p>
                </div>
              ) : null}
            </section>
          </div>
        </section>

        <section className="card carriers">
          <h2>{t.carriersTitle}</h2>
          <p className="muted">{t.carriersLead}</p>
          <div className="carrier-grid">
            {result.carriers.map((carrier) => {
              const meta = carrierCopy[carrier.id]
              const isCheapest =
                !result.vatWaived && carrier.id === result.cheapestCarrierId
              return (
                <article
                  key={carrier.id}
                  className={isCheapest ? 'carrier cheapest' : 'carrier'}
                >
                  <header>
                    <h3>{meta.name}</h3>
                    <div className="badges">
                      {carrier.isEstimate ? (
                        <span className="badge">{t.estimateBadge}</span>
                      ) : null}
                      {isCheapest ? (
                        <span className="badge badge-red">{t.cheapestBadge}</span>
                      ) : null}
                    </div>
                  </header>
                  <p className="muted">{meta.detail}</p>
                  <dl>
                    <div>
                      <dt>{t.feeLabel}</dt>
                      <dd>
                        {carrier.isEstimate && !result.vatWaived
                          ? t.feeRange(
                              formatChf(carrier.feeMinChf, lang),
                              formatChf(carrier.feeMaxChf, lang),
                            )
                          : formatChf(carrier.feeChf, lang)}
                      </dd>
                    </div>
                    <div>
                      <dt>{t.landedLabel}</dt>
                      <dd>{formatChf(carrier.landedCostChf, lang)}</dd>
                    </div>
                    <div>
                      <dt>{t.markupLabel}</dt>
                      <dd>{formatPercent(carrier.markupPercent, lang)}</dd>
                    </div>
                  </dl>
                </article>
              )
            })}
          </div>
          {result.savingsTip ? (
            <aside className="tip">
              <strong>{t.savingsTitle}</strong>
              <p>{t.savingsBody}</p>
            </aside>
          ) : null}
        </section>

        <section className="card pro-card">
          <p className="kicker">{t.proKicker}</p>
          <h2>{t.proTitle}</h2>
          <p>{t.proBody}</p>
          <button type="button" className="btn-primary" onClick={openPro}>
            {t.proCta}
          </button>
        </section>

        <section className="guide">
          <h2>{t.guideTitle}</h2>
          <div className="guide-grid">
            {t.guide.map((item) => (
              <article key={item.title} className="card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="faq">
          <h2>{t.faqTitle}</h2>
          <div className="faq-list">
            {t.faq.map((item) => (
              <details key={item.q} className="card">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>{t.disclaimer}</p>
        <p>{t.footer}</p>
      </footer>

      {proOpen ? (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setProOpen(false)}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pro-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="pro-modal-title">{t.modalTitle}</h2>
            <p>{t.modalBody}</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setProOpen(false)}
            >
              {t.modalClose}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
