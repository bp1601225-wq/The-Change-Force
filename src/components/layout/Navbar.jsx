
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Our impact', to: '/departments' },
  { label: 'Our approach', to: '/our-approach' },
  { label: 'Contact', to: '/contact' },
];

function NavigationLinks({ onNavigate, mobile = false }) {
  return (
    <>
      {links.map(({ label, to }, index) => (
        <motion.div
          key={to}
          initial={mobile ? { opacity: 0, x: -12 } : false}
          animate={mobile ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration: 0.3, delay: index * 0.06 }}
        >
          <NavLink
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group relative block py-2 text-[14px] font-medium transition-colors duration-300 ${
                isActive
                  ? 'text-[#103F3E]'
                  : 'text-[#637C78] hover:text-[#287C68]'
              } ${mobile ? 'w-full border-b border-[#103F3E]/[0.08] py-4 text-base' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                {label}
                {!mobile && (
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#287C68] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                )}
              </>
            )}
          </NavLink>
        </motion.div>
      ))}

      <Link
        to="/join-the-change"
        onClick={onNavigate}
        className={`group inline-flex items-center justify-center gap-2 rounded-full bg-[#103F3E] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#287C68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A35] ${
          mobile ? 'mt-5 w-full py-4' : 'ml-2 xl:ml-4'
        }`}
      >
        Get involved
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#103F3E]/[0.08] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="The Change Force home"
          className="group flex shrink-0 items-center gap-3"
        >
          <img
            src="/tcf-mark.png"
            alt=""
            className="h-10 w-16 object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            decoding="async"
          />

          <span className="text-[17px] font-semibold tracking-tight text-[#103F3E] sm:text-lg">
            The Change Force
            <span className="ml-1 text-[#D99A35]">.</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-5 xl:gap-8 lg:flex"
          aria-label="Main navigation"
        >
          <NavigationLinks onNavigate={closeMenu} />
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E3F0E7] text-[#103F3E] transition-colors hover:bg-[#E3F0E7] lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? 'close' : 'open'}
              initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
              transition={{ duration: 0.18 }}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#103F3E]/[0.08] bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-6 pb-7 pt-3">
              <NavigationLinks onNavigate={closeMenu} mobile />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
