export function formatChf(value: number, lang: 'de' | 'en'): string {
  return new Intl.NumberFormat(lang === 'de' ? 'de-CH' : 'en-CH', {
    style: 'currency',
    currency: 'CHF',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatPercent(value: number, lang: 'de' | 'en'): string {
  return `${new Intl.NumberFormat(lang === 'de' ? 'de-CH' : 'en-CH', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value)}%`
}

export function parseAmount(raw: string): number {
  const normalized = raw.replace(',', '.').trim()
  if (normalized === '') {
    return 0
  }
  const value = Number(normalized)
  return Number.isFinite(value) && value >= 0 ? value : 0
}
