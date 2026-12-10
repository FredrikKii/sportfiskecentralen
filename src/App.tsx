import { Fragment } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SmoothScroll from './components/SmoothScroll'
import ScrollToTop from './components/ScrollToTop'
import CookieBanner from './components/CookieBanner'
import GoogleAnalytics from './components/GoogleAnalytics'
import Home from './pages/Home'
import Waters from './pages/Waters'
import WaterDetail from './pages/WaterDetail'
import Reports from './pages/Reports'
import ReportDetail from './pages/ReportDetail'
import Guides from './pages/Guides'
import GuideDetail from './pages/GuideDetail'
import Contact from './pages/Contact'
import Credits from './pages/Credits'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'
import { LocaleProvider } from './i18n/LocaleProvider'
import { LOCALES, localizePath, localePrefix, readStoredLocale, sections, type Locale } from './i18n/locale'

function PreferredHome() {
  const stored = readStoredLocale()
  if (stored && stored !== 'sv') {
    return <Navigate to={localizePath('/', stored)} replace />
  }

  return <Home />
}

function routesFor(locale: Locale) {
  const prefix = localePrefix(locale)
  const waters = `${prefix}${sections.waters[locale]}`
  const reports = `${prefix}${sections.reports[locale]}`
  const guides = `${prefix}${sections.guides[locale]}`
  const contact = `${prefix}${sections.contact[locale]}`
  const credits = `${prefix}${sections.credits[locale]}`
  const privacy = `${prefix}${sections.privacy[locale]}`
  const home = locale === 'sv' ? '/' : `/${locale}`

  return (
    <Fragment key={locale}>
      <Route path={home} element={locale === 'sv' ? <PreferredHome /> : <Home />} />
      <Route path={waters} element={<Waters />} />
      <Route path={`${waters}/:id`} element={<WaterDetail />} />
      <Route path={reports} element={<Reports />} />
      <Route path={`${reports}/:id`} element={<ReportDetail />} />
      <Route path={`${prefix}/artiklar`} element={<Navigate to={reports} replace />} />
      <Route
        path={`${prefix}/artiklar/abborrfiske-ringsjon-hosten-2026`}
        element={<Navigate to={`${reports}/abborrfiske-ringsjon-hosten-2026`} replace />}
      />
      <Route path={guides} element={<Guides />} />
      <Route path={`${guides}/:id`} element={<GuideDetail />} />
      <Route path={contact} element={<Contact />} />
      <Route path={credits} element={<Credits />} />
      <Route path={privacy} element={<Privacy />} />
    </Fragment>
  )
}

export default function App() {
  return (
    <LocaleProvider>
      <div className="flex min-h-screen flex-col">
        <SmoothScroll />
        <ScrollToTop />
        <GoogleAnalytics />
        <CookieBanner />
        <Navbar />
        <main className="flex-1">
          <Routes>
            {LOCALES.map((locale) => routesFor(locale))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LocaleProvider>
  )
}
