import ReactGA from 'react-ga4'
import { hasAnalyticsConsent } from './cookieConsent'

export const GA_MEASUREMENT_ID = 'G-MHVJB7W8B6'

let initialized = false

export const initGA = () => {
  if (initialized || !hasAnalyticsConsent()) return

  ReactGA.initialize(GA_MEASUREMENT_ID, {
    gtagOptions: { send_page_view: false },
  })
  initialized = true
}

export const trackPageView = (path: string, language?: string) => {
  if (!initialized) return

  ReactGA.send({
    hitType: 'pageview',
    page: path,
    ...(language ? { content_language: language } : {}),
  })
}
