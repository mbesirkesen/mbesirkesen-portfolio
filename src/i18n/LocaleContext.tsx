import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Locale } from '../types/project'

type LocaleContextValue = {
  locale: Locale
  setLocale: (next: Locale) => void
  toggleLocale: () => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function getLocaleFromUrl(): Locale | null {
  try {
    const params = new URLSearchParams(window.location.search)
    const lang = params.get('lang')?.toLowerCase()
    if (lang === 'tr' || lang === 'en') return lang
  } catch {
    // ignore URL parse errors
  }
  return null
}

function getInitialLocale(): Locale {
  // 1. Explicit URL parameter (?lang=en or ?lang=tr) always wins for shareable links
  const fromUrl = getLocaleFromUrl()
  if (fromUrl) return fromUrl

  // 2. Previous manual choice saved by the visitor
  const saved = localStorage.getItem('site-locale')
  if (saved === 'tr' || saved === 'en') return saved

  // 3. Auto-detect browser language so international visitors land directly in English
  const browserLang = (navigator.language || '').toLowerCase()
  return browserLang.startsWith('tr') ? 'tr' : 'en'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    localStorage.setItem('site-locale', locale)
    document.documentElement.lang = locale

    try {
      const url = new URL(window.location.href)
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', locale)
        window.history.replaceState(null, '', url.toString())
      }
    } catch {
      // ignore history update errors
    }
  }, [locale])

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      toggleLocale: () => setLocale((prev) => (prev === 'tr' ? 'en' : 'tr')),
    }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) {
    throw new Error('useLocale must be used within LocaleProvider')
  }
  return ctx
}
