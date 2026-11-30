
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const revealLeft = {
  hidden: { opacity: 0, x: -45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const inViewOptions = {
  once: false,
  amount: 0.2,
  margin: '0px 0px -10% 0px',
};

const overviewCards = [
  {
    number: '01 / About',
    title: 'People are full of potential.',
    description:
      'Learn about our mission to empower people and create opportunities for communities to thrive.',
    label: 'Discover our story',
    to: '/about',
  },
  {
    number: '02 / Our impact',
    title: 'Three pathways. One purpose.',
    description:
      'See how we nurture talent, protect the environment, and explore agricultural innovation.',
    label: 'Explore our impact',
    to: '/departments',
  },
  {
    number: '03 / Our approach',
    title: 'Ideas become meaningful action.',
    description:
      'Follow how listening, collaboration, and learning help turn challenges into practical solutions.',
    label: 'How we work',
    to: '/our-approach',
  },
  {
    number: '04 / Get involved',
    title: 'There is a place for you.',
    description:
      'Bring your ideas, skills, resources, or partnership to help move meaningful work forward.',
    label: 'Find a way to help',
    to: '/join-the-change',
  },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const pathwaysRef = useRef(null);
  const aboutImageRef = useRef(null);
  const aboutCaptionRef = useRef(null);
  const aboutContentRef = useRef(null);
  const overviewHeadingRef = useRef(null);
  const overviewCardsRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const pathwaysInView = useInView(pathwaysRef, inViewOptions);
  const aboutImageInView = useInView(aboutImageRef, inViewOptions);
  const aboutCaptionInView = useInView(aboutCaptionRef, inViewOptions);
  const aboutContentInView = useInView(aboutContentRef, inViewOptions);
  const overviewHeadingInView = useInView(overviewHeadingRef, inViewOptions);
  const overviewCardsInView = useInView(overviewCardsRef, inViewOptions);

  return (
    <main className="overflow-hidden">

      {/* HERO */}
      <section ref={heroRef} className="home-hero relative isolate overflow-hidden">
        <motion.img
          className="home-hero-image"
          src="https://images.unsplash.com/photo-1551791506-775250793386?auto=format&fit=crop&w=2000&q=90"
          alt="Community members working together in a green field"
          style={{ y: heroImageY }}
          initial={{ scale: 1.1 }}
          animate={{ scale: [1, 1.025, 1] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="home-hero-overlay" />

        <motion.div
          className="home-hero-copy relative z-10"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.p
            className="site-eyebrow site-eyebrow-light"
            variants={reveal}
          >
            <span />
            Where impact matters
          </motion.p>

          <motion.h1 variants={reveal}>
            Creating change that <em>takes root.</em>
          </motion.h1>

          <motion.p
            className="home-hero-description"
            variants={reveal}
          >
            We empower people, nurture talent, protect our environment, and
            advance agricultural innovation for communities that thrive.
          </motion.p>

          <motion.div
            className="home-hero-actions"
            variants={reveal}
          >
            <Link
              className="site-button site-button-primary"
              to="/departments"
            >
              Explore our impact <ArrowRight size={17} />
            </Link>

            <Link className="site-text-link" to="/about">
              Discover our story <ArrowUpRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            className="home-hero-note"
            variants={reveal}
          >
            <div className="home-avatar-stack" aria-hidden="true">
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

        <motion.aside
          className="home-hero-card"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span>Our vision</span>
          <p>A future where talents, ideas, and communities thrive.</p>
        </motion.aside>
      </section>

      {/* PATHWAYS */}
      <motion.section
        ref={pathwaysRef}
        className="home-pathways"
        initial="hidden"
        animate={pathwaysInView ? 'visible' : 'hidden'}
        variants={stagger}
      >
        <motion.p variants={reveal}>
          One organization
        </motion.p>

        <div className="home-pathway-list">
          <motion.span variants={reveal}>01 Talent</motion.span>
          <motion.span variants={reveal}>02 Environment</motion.span>
          <motion.span variants={reveal}>03 Agriculture</motion.span>
        </div>

        <motion.div variants={reveal}>
          <Link to="/departments">
            Three pathways to change <ArrowRight size={17} />
          </Link>
        </motion.div>
      </motion.section>

      {/* ABOUT */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#F1F8F3] via-white to-[#F8FBF8] py-20 sm:py-28">

        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-green-100/40 blur-3xl" />

        <div className="site-shell relative z-10 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* IMAGE */}
          <motion.div
            ref={aboutImageRef}
            className="relative"
            initial="hidden"
            animate={aboutImageInView ? 'visible' : 'hidden'}
            variants={revealLeft}
          >
            <div className="relative overflow-hidden rounded-[2rem] bg-emerald-100 p-2">
              <motion.img
                src="https://images.unsplash.com/photo-1536337005238-94b997371b40?auto=format&fit=crop&w=1200&q=85"
                alt="A young student sharing his ideas"
                loading="lazy"
                className="h-[420px] w-full rounded-[1.6rem] object-cover sm:h-[520px]"
                whileHover={{ scale: 1.035 }}
                transition={{ duration: 0.7 }}
              />
            </div>

            <motion.div
              ref={aboutCaptionRef}
              className="absolute -bottom-7 left-5 right-5 rounded-2xl bg-white/95 p-6 shadow-[0_15px_45px_-25px_rgba(16,80,54,0.25)] backdrop-blur-sm sm:left-10 sm:right-10"
              initial={false}
              animate={{
                opacity: aboutCaptionInView ? 1 : 0,
                y: aboutCaptionInView ? 0 : 25,
              }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
                Who we are
              </span>

              <p className="text-lg font-medium leading-relaxed text-slate-800">
                Every individual has potential. Every idea can spark change.
              </p>
            </motion.div>
          </motion.div>

          {/* ABOUT CONTENT */}
          <motion.div
            ref={aboutContentRef}
            className="pt-5 lg:pt-0"
            initial="hidden"
            animate={aboutContentInView ? 'visible' : 'hidden'}
            variants={stagger}
          >
            <motion.p
              variants={reveal}
              className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700"
            >
              <span className="h-1.5 w-7 rounded-full bg-emerald-600" />
              About The Change Force
            </motion.p>

            <motion.h2
              variants={reveal}
              className="mb-7 text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl"
            >
              We turn potential into
              <span className="block font-serif italic font-normal text-emerald-700">
                opportunity.
              </span>
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mb-5 text-lg leading-8 text-slate-600"
            >
              The Change Force empowers people, nurtures talent, and creates
              practical opportunities for communities to thrive.
            </motion.p>

            <motion.p
              variants={reveal}
              className="mb-9 text-base leading-8 text-slate-500"
            >
              From hands-on learning and environmental care to agricultural
              innovation, we bring people and ideas together to build a more
              sustainable future.
            </motion.p>

            <motion.div variants={reveal}>
              <Link
                className="group inline-flex items-center gap-3 rounded-full bg-emerald-700 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-emerald-800 hover:shadow-lg hover:shadow-emerald-900/15"
                to="/about"
              >
                Read more
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FFF8E9] via-[#FFFCF5] to-[#F1F7F1] py-20 sm:py-28">

        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-amber-200/30 blur-[100px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-emerald-200/30 blur-[110px]" />

        <div className="site-shell relative z-10">

          {/* HEADING */}
          <motion.div
            ref={overviewHeadingRef}
            className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end"
            initial="hidden"
            animate={overviewHeadingInView ? 'visible' : 'hidden'}
            variants={stagger}
          >
            <div>
              <motion.p
                variants={reveal}
                className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-800"
              >
                <span className="h-px w-9 bg-emerald-700" />
                Explore The Change Force
              </motion.p>

              <motion.h2
                variants={reveal}
                className="text-4xl font-semibold leading-[1.12] tracking-tight text-[#172C24] sm:text-5xl lg:text-6xl"
              >
                Get to know
                <span className="mt-1 block font-serif font-normal italic text-emerald-800">
                  our work.
                </span>
              </motion.h2>
            </div>

            <motion.p
              variants={reveal}
              className="max-w-md pb-1 text-[15px] leading-7 text-slate-600"
            >
              Discover who we are, where we focus, how we work, and the many
              ways you can be part of lasting change.
            </motion.p>
          </motion.div>

          {/* CARDS */}
          <motion.div
            ref={overviewCardsRef}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            initial="hidden"
            animate={overviewCardsInView ? 'visible' : 'hidden'}
            variants={stagger}
          >
            {overviewCards.map((card) => (
              <motion.article
                key={card.number}
                variants={reveal}
                whileHover={{ y: -6 }}
                className="group relative flex min-h-[285px] flex-col overflow-hidden rounded-[1.4rem] bg-white/75 p-7 transition-colors duration-300 hover:bg-white sm:p-8"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#F2F6EC] transition-transform duration-700 group-hover:scale-125" />

                <div className="relative mb-auto flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.18em] text-emerald-800">
                    {card.number}
                  </span>

                  <span className="h-2 w-2 rounded-full bg-amber-400 transition-transform duration-300 group-hover:scale-150" />
                </div>

                <div className="relative mt-12">
                  <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#1B3027]">
                    {card.title}
                  </h3>

                  <p className="mb-7 text-[13px] leading-6 text-slate-600">
                    {card.description}
                  </p>

                  <Link
                    to={card.to}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 transition-all duration-300 group-hover:gap-3"
                  >
                    {card.label}
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                <div className="absolute bottom-0 left-7 right-7 h-[2px] origin-left scale-x-0 bg-emerald-700/70 transition-transform duration-500 group-hover:scale-x-100 sm:left-8 sm:right-8" />
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

    </main>
  );
}
