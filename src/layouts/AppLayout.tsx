import { useEffect } from "react"
import { useLocation } from "react-router"
import { ArrowUpRight } from "../components/icons"
import { SiteFooter } from "../components/SiteFooter"
import { SiteHeader } from "../components/SiteHeader"
import { PageTransition } from "../animations/PageTransition"

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export function AppLayout() {
  return (
    <main>
      <ScrollToTop />
      <SiteHeader />
      <div className="page-content">
        <PageTransition />
        <section
          className="newsletter-cta section-shell"
          aria-labelledby="newsletter-title"
        >
          <div>
            <div className="eyebrow light">
              <span /> Stay connected
            </div>
            <h2 id="newsletter-title">
              Good things grow when <em>we stay in touch.</em>
            </h2>
            <p>
              Get occasional updates about our work and opportunities to make a
              difference.
            </p>
          </div>
          <a
            className="button button-light"
            href="mailto:hello@thechangeforce.org?subject=Newsletter%20updates"
          >
            Join our newsletter <ArrowUpRight size={17} />
          </a>
        </section>
        <SiteFooter />
      </div>
    </main>
  )
}
