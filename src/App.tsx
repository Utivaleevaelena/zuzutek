import { Header } from './components/Header.tsx'
import { Footer } from './components/Footer.tsx'
import { HowItWorks } from './pages/HowItWorks.tsx'
import { ServicesPricing } from './pages/ServicesPricing.tsx'
import { AiAutomation } from './pages/AiAutomation.tsx'
import { FreeConsultation } from './pages/FreeConsultation.tsx'
import { NotFound } from './pages/NotFound.tsx'
import { Privacy } from './pages/Privacy.tsx'
import { Home } from './pages/Home.tsx'
import { OurWork } from './pages/OurWork.tsx'
import { cases } from './work/cases.ts'
import { currentRoutePath } from './sitePaths.ts'

/** Minimal pathname switch (no router dependency). Unknown paths render the 404 page. */
const path = currentRoutePath

/** Home, plus approved routes whose pages are not built yet (/about, /thank-you): they keep opening Home for now. */
const HOME_PATHS = new Set(['', '/index.html', '/about', '/thank-you'])

export default function App() {
  const workCase = cases.find((item) => item.href === path())

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        {path() === '/how-it-works' ? (
          <HowItWorks />
        ) : path() === '/services-pricing' ? (
          <ServicesPricing />
        ) : path() === '/ai-automation' ? (
          <AiAutomation />
        ) : path() === '/free-consultation' ? (
          <FreeConsultation />
        ) : path() === '/privacy' ? (
          <Privacy />
        ) : path() === '/work' ? (
          <OurWork />
        ) : workCase ? (
          <workCase.Page />
        ) : HOME_PATHS.has(path()) ? (
          <Home />
        ) : (
          <NotFound />
        )}
      </main>
      <Footer />
    </>
  )
}
