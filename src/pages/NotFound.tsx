import { Link } from "react-router"
import { ArrowRight } from "../components/icons"

export function NotFound() {
  return (
    <section className="not-found section-shell">
      <p>404</p>
      <h1>
        This page hasn&apos;t <em>taken root.</em>
      </h1>
      <Link className="button button-primary" to="/">
        Return home <ArrowRight />
      </Link>
    </section>
  )
}
