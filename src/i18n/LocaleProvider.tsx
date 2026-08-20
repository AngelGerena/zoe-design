import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { strings, type Locale, type StringKey } from './strings'

const KEY = 'zoe.locale'

type Ctx = {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (k: StringKey, vars?: Record<string, string | number>) => string
}

const LocaleContext = createContext<Ctx | null>(null)

function detect(): Locale {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'ht') return saved
  } catch { /* private mode */ }
  return navigator.language?.toLowerCase().startsWith('ht') ? 'ht' : 'en'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detect)

  useEffect(() => {
    document.documentElement.lang = locale
    try { localStorage.setItem(KEY, locale) } catch { /* ignore */ }
  }, [locale])

  const t: Ctx['t'] = (k, vars) => {
    const entry = strings[k]
    // fall back to English if the Kreyol string is missing, never to the raw key
    let out: string = entry?.[locale] || entry?.en || k
    if (vars) for (const [n, v] of Object.entries(vars)) out = out.replace(`{${n}}`, String(v))
    return out
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale: setLocaleState, t }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside <LocaleProvider>')
  return ctx
}
