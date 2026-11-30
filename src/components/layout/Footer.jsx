import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const footerGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Our impact', to: '/departments' },
      { label: 'Our approach', to: '/our-approach' },
    ],
  },
  {
    title: 'Get involved',
    links: [
      { label: 'Partner', to: '/join-the-change' },
      { label: 'Volunteer', to: '/join-the-change' },
      { label: 'Support us', to: '/donate' },
    ],
  },
];

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-top">
        <div className="site-footer-brand">
          <strong>The Change Force</strong>
          <p>
            Empowering people. Reimagining resources.
            <br />
            Exploring better ways to grow.
          </p>
        </div>
        <div className="site-footer-links">
          {footerGroups.map(({ title, links }) => (
            <div key={title}>
              <span>{title}</span>
              {links.map(({ label, to }) => (
                <Link key={label} to={to}>{label}</Link>
              ))}
            </div>
          ))}
          <div>
            <span>Connect</span>
            <a href="mailto:hello@thechangeforce.org">hello@thechangeforce.org</a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
      </div>
      <div className="site-footer-bottom">
        <p>© {currentYear} The Change Force. Where impact matters.</p>
        <Link to="/">
          Back home <span><ArrowUpRight size={15} /></span>
        </Link>
      </div>
    </footer>
  );
}
