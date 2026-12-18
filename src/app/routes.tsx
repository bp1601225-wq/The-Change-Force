import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  createBrowserRouter,
  Link,
  NavLink,
  Outlet,
  useLocation,
} from "react-router"

const ArrowUpRight = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" height={size} viewBox="0 0 24 24" width={size}>
    <path
      d="M5 19 19 5M8 5h11v11"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
)

const ArrowRight = () => (
  <svg aria-hidden="true" height="18" viewBox="0 0 24 24" width="18">
    <path
      d="M5 12h14m-5-5 5 5-5 5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
)

const icons = {
  education: (
    <svg aria-hidden="true" viewBox="0 0 32 32">
      <path d="m4 12 12-6 12 6-12 6-12-6Z" />
      <path d="M9 15.5V22c3.8 3.2 10.2 3.2 14 0v-6.5M28 12v8" />
    </svg>
  ),
  environment: (
    <svg aria-hidden="true" viewBox="0 0 32 32">
      <path d="M26 5C15 6 8 11 8 20c0 4 3 7 7 7 9 0 11-11 11-22Z" />
      <path d="M6 27c4-7 9-11 16-16" />
    </svg>
  ),
  agriculture: (
    <svg aria-hidden="true" viewBox="0 0 32 32">
      <path d="M16 27V13M16 18c-7 0-10-4-10-10 7 0 10 4 10 10Zm0 4c7 0 10-4 10-10-7 0-10 4-10 10Z" />
    </svg>
  ),
}

const impactAreas = [
  {
    number: "01",
    title: "Educational impact",
    text: "Helping young people discover their strengths through STEM, technology, mentorship, and practical learning.",
    detail:
      "We create opportunities for students to explore their interests, develop their talents, and apply learning to real-world challenges—preparing a new generation of thinkers, creators, and problem-solvers.",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=85",
    icon: icons.education,
  },
  {
    number: "02",
    title: "Environmental impact",
    text: "Turning environmental challenges into opportunities through education, recycling, and resource recovery.",
    detail:
      "Our work extends beyond clean-ups. We encourage responsible environmental practices, explore useful new lives for discarded materials, and make environmental protection a shared responsibility.",
    image:
      "https://images.unsplash.com/photo-1607240204413-e51a4afa6f12?auto=format&fit=crop&w=1000&q=85",
    icon: icons.environment,
  },
  {
    number: "03",
    title: "Agricultural innovation",
    text: "Exploring climate-resilient farming, smart technologies, and better ways to grow for a sustainable future.",
    detail:
      "Together with farmers, researchers, and experts, we investigate soilless farming, promising crops, smarter cultivation, and value-chain opportunities for a more resilient food system.",
    image:
      "https://images.unsplash.com/photo-1567497063796-7952e455a2a6?auto=format&fit=crop&w=1000&q=85",
    icon: icons.agriculture,
  },
]

const approach = [
  [
    "01",
    "Identify the challenge",
    "We listen to communities and understand where practical intervention can make a difference.",
  ],
  [
    "02",
    "Explore solutions",
    "We combine creativity, research, technology, and local knowledge to find better answers.",
  ],
  [
    "03",
    "Collaborate",
    "We bring schools, communities, experts, institutions, and development partners together.",
  ],
  [
    "04",
    "Put ideas to work",
    "We translate promising ideas into structured, practical projects with real-world value.",
  ],
  [
    "05",
    "Learn and improve",
    "We measure progress, document lessons, and use evidence to strengthen every initiative.",
  ],
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Header() {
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

function Footer() {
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
            <a href="mailto:info@thechangeforce.com">
              hello@thechangeforce.org
            </a>
           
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

function Layout() {
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <main>
      <ScrollToTop />
      <Header />
      <div className="page-content">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={location.pathname}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.28,
              ease: "easeOut",
            }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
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
        <Footer />
      </div>
    </main>
  )
}

function Home() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      <section className="hero">
        <motion.img
          className="hero-background"
          src="https://images.unsplash.com/photo-1551791506-775250793386?auto=format&fit=crop&w=2000&q=90"
          alt="Community members working together in a green field"
          initial={shouldReduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="hero-overlay" />
        <motion.div
          className="hero-copy"
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12, delayChildren: 0.15 },
            },
          }}
        >
          <motion.div
            className="eyebrow"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span /> Where impact matters
          </motion.div>
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 35 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            Creating change that <em>takes root.</em>
          </motion.h1>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            We empower people, nurture talent, protect our environment, and
            advance agricultural innovation for communities that thrive.
          </motion.p>
          <motion.div
            className="hero-actions"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link className="button button-primary" to="/impact">
              Explore our impact <ArrowRight />
            </Link>
            <Link className="text-link" to="/about">
              Discover our story <ArrowUpRight size={16} />
            </Link>
          </motion.div>
          <motion.div
            className="hero-note"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            transition={{ duration: 0.7 }}
          >
            <div className="avatar-stack" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <p>
              <strong>People. Ideas. Possibility.</strong>
              <br />
              One shared purpose for tomorrow.
            </p>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-card"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>Our vision</span>
          <p>A future where talents, ideas, and communities thrive.</p>
        </motion.div>
      </section>
      <section className="home-pathways section-shell">
        <p>One organization</p>
        <div>
          <span>01 Talent</span>
          <span>02 Environment</span>
          <span>03 Agriculture</span>
        </div>
        <Link to="/impact">
          Three pathways to change <ArrowUpRight size={17} />
        </Link>
      </section>
      <section className="about home-about section-shell">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1536337005238-94b997371b40?auto=format&fit=crop&w=1200&q=85"
            alt="A young student sharing his ideas"
          />
          <div className="about-caption">
            <span>Who we are</span>
            <p>Every individual has potential. Every idea can spark change.</p>
          </div>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span /> About The Change Force
          </div>
          <h2>
            We turn potential into <em>opportunity.</em>
          </h2>
          <p className="lead">
            The Change Force empowers people, nurtures talent, and creates
            practical opportunities for communities to thrive.
          </p>
          <p>
            From hands-on learning and environmental care to agricultural
            innovation, we bring people and ideas together to build a more
            sustainable future.
          </p>
          <Link className="button button-primary home-about-link" to="/about">
            Read more <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="home-overview section-shell">
        <div className="home-overview-heading">
          <div>
            <div className="eyebrow">
              <span /> Explore The Change Force
            </div>
            <h2>
              Get to know <em>our work.</em>
            </h2>
          </div>
          <p>
            Discover who we are, where we focus, how we work, and ways you can
            be part of lasting change.
          </p>
        </div>
        <div className="home-overview-grid">
          <article className="home-overview-card">
            <span>01 / About</span>
            <h3>People are full of potential.</h3>
            <p>
              Learn about our mission to empower people and create opportunities
              for communities to thrive.
            </p>
            <Link
              className="button button-primary home-overview-link"
              to="/about"
            >
              Discover our story <ArrowUpRight size={16} />
            </Link>
          </article>
          <article className="home-overview-card">
            <span>02 / Our impact</span>
            <h3>Three pathways. One purpose.</h3>
            <p>
              See how we nurture talent, protect the environment, and explore
              agricultural innovation.
            </p>
            <Link
              className="button button-primary home-overview-link"
              to="/impact"
            >
              Explore our impact <ArrowUpRight size={16} />
            </Link>
          </article>
          <article className="home-overview-card">
            <span>03 / Our approach</span>
            <h3>Ideas become meaningful action.</h3>
            <p>
              Follow how listening, collaboration, and learning help turn
              challenges into practical solutions.
            </p>
            <Link
              className="button button-primary home-overview-link"
              to="/approach"
            >
              How we work <ArrowUpRight size={16} />
            </Link>
          </article>
          <article className="home-overview-card">
            <span>04 / Get involved</span>
            <h3>There is a place for you.</h3>
            <p>
              Bring your ideas, skills, resources, or partnership to help move
              meaningful work forward.
            </p>
            <Link
              className="button button-primary home-overview-link"
              to="/contact"
            >
              Find a way to help <ArrowUpRight size={16} />
            </Link>
          </article>
        </div>
      </section>
    </>
  )
}

function PageHero({
  eyebrow,
  title,
  accent,
  text,
}: {
  eyebrow: string
  title: string
  accent: string
  text: string
}) {
  return (
    <section className="page-hero section-shell">
      <div className="eyebrow">
        <span /> {eyebrow}
      </div>
      <div className="page-hero-grid">
        <h1>
          {title} <em>{accent}</em>
        </h1>
        <p>{text}</p>
      </div>
    </section>
  )
}

function About() {
  return (
    <>
      <PageHero
        eyebrow="About The Change Force"
        title="A force for"
        accent="positive change."
        text="We believe every individual has potential, every idea can spark transformation, and every community deserves the opportunity to thrive."
      />
      <section className="about section-shell">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1536337005238-94b997371b40?auto=format&fit=crop&w=1200&q=85"
            alt="A young student sharing his ideas"
          />
          <div className="about-caption">
            <span>Our belief</span>
            <p>
              Every individual has potential.
              <br />
              Every idea can spark transformation.
            </p>
          </div>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span /> Who we are
          </div>
          <h2>
            More than inspiration. We create <em>opportunity.</em>
          </h2>
          <p className="lead">
            We bridge gaps, develop practical solutions, and create
            opportunities that respond to the real needs of individuals and
            communities.
          </p>
          <p>
            From introducing young people to STEM and emerging technologies, to
            transforming waste into useful resources and exploring smarter
            agricultural practices—we turn today&apos;s challenges into
            tomorrow&apos;s possibilities.
          </p>
          <div className="mission-grid">
            <div>
              <span>Mission</span>
              <p>
                Empower society through talent, environmental care, and
                agricultural innovation.
              </p>
            </div>
            <div>
              <span>Vision</span>
              <p>
                Create a future where talents, ideas, and communities thrive.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="beliefs section-shell">
        <div>
          <span>We develop people</span>
          <p>Talent nurturing, technology awareness, and practical learning.</p>
        </div>
        <div>
          <span>We rethink resources</span>
          <p>Recycling, environmental education, and pollution reduction.</p>
        </div>
        <div>
          <span>We explore better growth</span>
          <p>Climate-resilient farming and emerging agricultural technology.</p>
        </div>
      </section>
    </>
  )
}

function Impact() {
  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Three pathways."
        accent="One purpose."
        text="Our departments connect people, ideas, and resources to create opportunities, address community challenges, and build a more sustainable future."
      />
      <section className="impact section-shell page-impact">
        <div className="impact-grid">
          {impactAreas.map((area) => (
            <article className="impact-card" key={area.title}>
              <div className="impact-image">
                <img src={area.image} alt="" />
                <span className="impact-icon">{area.icon}</span>
              </div>
              <div className="impact-card-copy">
                <span className="card-number">{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <p className="impact-detail">{area.detail}</p>
                <Link to="/contact">
                  Work with us <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <JoinBanner />
    </>
  )
}

function Approach() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="Ideas become"
        accent="meaningful action."
        text="Our approach starts with listening and ends with learning—bringing communities, expertise, and practical solutions together at every step."
      />
      <section className="approach section-shell">
        <div className="approach-intro">
          <div className="eyebrow light">
            <span /> Our approach
          </div>
          <h2>
            From a bold idea
            <br />
            to <em>lasting impact.</em>
          </h2>
          <p>
            Thoughtful action, grounded in local needs and built through
            collaboration.
          </p>
        </div>
        <div className="steps">
          {approach.map(([number, title, text]) => (
            <article className="step" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <ArrowUpRight size={18} />
            </article>
          ))}
        </div>
      </section>
      <section className="collaboration section-shell">
        <div className="eyebrow">
          <span /> Built together
        </div>
        <h2>
          Progress happens through <em>collaboration.</em>
        </h2>
        <p>
          We welcome schools, communities, public institutions, businesses,
          technical experts, researchers, and development organizations to
          strengthen ideas and expand what is possible.
        </p>
        <Link className="button button-primary" to="/contact">
          Start a conversation <ArrowRight />
        </Link>
      </section>
    </>
  )
}

function JoinBanner() {
  return (
    <section className="join section-shell">
      <div className="join-inner">
        <div className="join-copy">
          <div className="eyebrow light">
            <span /> Join the change
          </div>
          <h2>
            Something valuable
            <br />
            starts with <em>you.</em>
          </h2>
          <p>
            Your ideas, skills, resources, or partnership can help create
            meaningful opportunities and lasting community change.
          </p>
        </div>
        <div className="join-actions">
          <a
            className="button button-light"
            href="mailto:hello@thechangeforce.org"
          >
            Partner with us <ArrowUpRight size={17} />
          </a>
          <a
            className="button button-outline"
            href="mailto:hello@thechangeforce.org?subject=I%20want%20to%20volunteer"
          >
            Become a volunteer <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Your contribution can"
        accent="move ideas forward."
        text="Whether you bring an idea, a skill, a resource, or a partnership, there is a place for you in creating meaningful change."
      />
      <section className="contact-grid section-shell">
        <div className="contact-image">
          <img
            src="https://images.unsplash.com/photo-1473605768212-7e1f2c756179?auto=format&fit=crop&w=1200&q=85"
            alt="Community members gathering together"
          />
        </div>
        <div className="contact-options">
          <div>
            <span>01</span>
            <h3>Partner with us</h3>
            <p>
              Collaborate on practical projects that respond to community needs.
            </p>
          </div>
          <div>
            <span>02</span>
            <h3>Volunteer your skills</h3>
            <p>
              Contribute your time, expertise, and creativity to our
              initiatives.
            </p>
          </div>
          <div>
            <span>03</span>
            <h3>Support our work</h3>
            <p>
              Help mobilize the resources and knowledge needed to advance our
              work.
            </p>
          </div>
          <a
            className="button button-primary"
            href="mailto:hello@thechangeforce.org"
          >
            info@thechangeforce.com <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </>
  )
}

function NotFound() {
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

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "impact", Component: Impact },
      { path: "approach", Component: Approach },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
])
