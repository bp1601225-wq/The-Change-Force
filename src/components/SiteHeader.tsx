import { useState } from "react"
import { Link, NavLink } from "react-router"
import { ArrowUpRight } from "./icons"

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="The Change Force home">
        <img src="/tcf-mark.png" alt="" />
        <span>The Change Force</span>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav
        className={menuOpen ? "nav-links open" : "nav-links"}
        aria-label="Main navigation"
      >
        <NavLink to="/home" onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/about" onClick={closeMenu}>
          About
        </NavLink>
        <NavLink to="/impact" onClick={closeMenu}>
          Our impact
        </NavLink>
        <NavLink to="/approach" onClick={closeMenu}>
          Our approach
          
        </NavLink>
        <NavLink to="/contact" onClick={closeMenu}>
          Contact
        </NavLink>
      </nav>
      <Link className="nav-cta" to="/contact">
        Join the change <ArrowUpRight size={16} />
      </Link>
    </header>
  )
}
