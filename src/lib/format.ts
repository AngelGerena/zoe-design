import type { Locale } from '../i18n/strings'

export function money(cents: number, locale: Locale = 'en') {
  return new Intl.NumberFormat(locale === 'ht' ? 'fr-HT' : 'en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100)
}

/** Pick the localised column with an English fallback. Never render null. */
export function pick<T extends object>(row: T, base: string, locale: Locale): string {
  const r = row as Record<string, unknown>
  const v = r[`${base}_${locale}`] ?? r[`${base}_en`]
  return typeof v === 'string' ? v : ''
}
