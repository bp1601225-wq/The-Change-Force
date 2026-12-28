import { Link } from "react-router"

export function SiteFooter() {
  return (
    <footer className="footer section-shell">
      <div className="footer-top">
        <div className="footer-brand">
          <strong>The Change Force</strong>
          <p>
            Empowering people. Reimagining resources.
            <br />
            Exploring better ways to grow.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <span>Explore</span>
            <Link to="/about">About us</Link>
            <Link to="/impact">Our impact</Link>
            <Link to="/approach">Our approach</Link>
          </div>
          <div>
            <span>Get involved</span>
            <Link to="/contact">Partner</Link>
            <Link to="/contact">Volunteer</Link>
            <a href="mailto:info@thechangeforce.com">Support us</a>
          </div>
          <div>
            <span>Connect</span>
            <a href="mailto:info@thechangeforce.com">info@thechangeforce.com</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} The Change Force. Where impact matters.
        </p>
        <Link to="/">
          Back home <span>↑</span>
        </Link>
      </div>
    </footer>
  )
}
