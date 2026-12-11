import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { localeFromPath } from '../i18n/locale'
import { trackPageView } from '../utils/analytics'

export default function GoogleAnalytics() {
  const { pathname, search } = useLocation()
  const language = localeFromPath(pathname)

  useEffect(() => {
    trackPageView(pathname + search, language)
  }, [pathname, search, language])

  return null
}
