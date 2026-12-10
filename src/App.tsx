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
import { readStoredLocale } from './i18n/locale'

function PreferredHome() {
  if (readStoredLocale() === 'en') {
    return <Navigate to="/en" replace />
  }

  return <Home />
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
            <Route path="/" element={<PreferredHome />} />
            <Route path="/fiskevatten" element={<Waters />} />
            <Route path="/fiskevatten/:id" element={<WaterDetail />} />
            <Route path="/rapporter" element={<Reports />} />
            <Route path="/rapporter/:id" element={<ReportDetail />} />
            <Route path="/artiklar" element={<Navigate to="/rapporter" replace />} />
            <Route
              path="/artiklar/abborrfiske-ringsjon-hosten-2026"
              element={<Navigate to="/rapporter/abborrfiske-ringsjon-hosten-2026" replace />}
            />
            <Route path="/guider" element={<Guides />} />
            <Route path="/guider/:id" element={<GuideDetail />} />
            <Route path="/kontakt" element={<Contact />} />
            <Route path="/credits" element={<Credits />} />
            <Route path="/integritet" element={<Privacy />} />

            <Route path="/en" element={<Home />} />
            <Route path="/en/waters" element={<Waters />} />
            <Route path="/en/waters/:id" element={<WaterDetail />} />
            <Route path="/en/reports" element={<Reports />} />
            <Route path="/en/reports/:id" element={<ReportDetail />} />
            <Route path="/en/artiklar" element={<Navigate to="/en/reports" replace />} />
            <Route
              path="/en/artiklar/abborrfiske-ringsjon-hosten-2026"
              element={<Navigate to="/en/reports/abborrfiske-ringsjon-hosten-2026" replace />}
            />
            <Route path="/en/guides" element={<Guides />} />
            <Route path="/en/guides/:id" element={<GuideDetail />} />
            <Route path="/en/contact" element={<Contact />} />
            <Route path="/en/credits" element={<Credits />} />
            <Route path="/en/privacy" element={<Privacy />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LocaleProvider>
  )
}
