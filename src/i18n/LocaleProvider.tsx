import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { htmlLang, localeFromPath, localizePath, type Locale } from './locale'

const LocaleContext = createContext<Locale>('sv')

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const locale = localeFromPath(pathname)

  useEffect(() => {
    document.documentElement.lang = htmlLang(locale)
  }, [locale])

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale(): Locale {
  return useContext(LocaleContext)
}

export function useLocalize(): (path: string) => string {
  const locale = useLocale()
  return (path: string) => localizePath(path, locale)
}
