import { motion, useReducedMotion } from "motion/react"
import { Link } from "react-router"
import { ArrowRight, ArrowUpRight } from "../components/icons"
import heroImage from "../assets/images/classroom-workshop.webp"
import communityModelImage from "../assets/images/students-community-model.jpeg"

export function Home() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      <section className="hero">
        <motion.img
          className="hero-background"
          src={heroImage}
          alt="A teacher leading a classroom workshop"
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
            src={communityModelImage}
            alt="Students presenting a community model"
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
