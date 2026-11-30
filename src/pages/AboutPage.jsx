
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Target,
  Heart,
  Leaf,
  Lightbulb,
  Users,
  Globe2,
  GraduationCap,
  Recycle,
  Sprout,
  Quote,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import CallToAction from '../components/ui/CallToAction.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const viewport = {
  once: false,
  amount: 0.15,
};

const pillars = [
  {
    number: '01',
    title: 'Educational Impact',
    subtitle: 'Empowering minds. Unlocking potential.',
    description:
      'We introduce young people to Artificial STEM, emerging technologies and practical knowledge that help them discover their talents and prepare for the future.',
    icon: GraduationCap,
    tags: ['Artificial STEM', 'Emerging Technologies', 'Youth Development'],
  },
  {
    number: '02',
    title: 'Environmental Impact',
    subtitle: 'Protecting our planet. Inspiring action.',
    description:
      'We promote environmental protection through waste transformation, resource recovery and sustainable practices that contribute to cleaner communities.',
    icon: Recycle,
    tags: ['Waste Transformation', 'Sustainability', 'Environmental Care'],
  },
  {
    number: '03',
    title: 'Agricultural Innovation',
    subtitle: 'Growing ideas. Sustaining communities.',
    description:
      'We explore innovative agricultural practices that create opportunities, strengthen livelihoods and contribute to sustainable community development.',
    icon: Sprout,
    tags: ['Smart Agriculture', 'Innovation', 'Sustainable Livelihoods'],
  },
];

const values = [
  {
    icon: Heart,
    title: 'People Empowerment',
    description:
      'We believe everyone deserves opportunities to develop their potential and thrive.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We embrace creative ideas and practical solutions to address society’s challenges.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description:
      'We champion solutions that protect our environment and benefit future generations.',
  },
  {
    icon: Users,
    title: 'Collective Action',
    description:
      'We believe lasting transformation happens when people and communities work together.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who we are"
        title="We Are a Force for Positive Change."
        description="The Change Force (TCF) is a non-governmental organization committed to empowering people, nurturing talents, protecting the environment, and advancing agricultural innovation to create sustainable and meaningful change in society."
      />

      <main className="about-page overflow-hidden bg-white text-[#103F3E]">
        {/* ABOUT */}
        <section className="relative bg-gradient-to-br from-[#F7FAF7] via-white to-[#E3F0E7] px-5 py-24 sm:px-8 lg:py-36">
          <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2 lg:gap-24">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <motion.div
                variants={reveal}
                className="mb-8 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700"
              >
                <Sparkles size={17} />
                About The Change Force
              </motion.div>

              <motion.h2
                variants={reveal}
                className="max-w-xl text-4xl font-semibold leading-[1.2] tracking-tight text-[#103F3E] sm:text-5xl lg:text-[3.7rem]"
              >
                Every possibility deserves an{' '}
                <span className="bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent">
                  opportunity to thrive.
                </span>
              </motion.h2>

              <motion.div
                variants={reveal}
                className="mt-9 max-w-xl space-y-7 text-[16px] leading-[2] text-[#637C78]
                rounded-lg bg-amber-50 p-6  
                "
              >
                <p>
                  We believe every individual has potential, every idea can
                  spark transformation, and every community deserves the
                  opportunity to thrive.
                </p>

                <p>
                  Unlocking this potential requires more than inspiration.
                  It requires access to opportunities, practical knowledge,
                  innovative solutions and collective effort.
                </p>

                <p>
                  Through our three impact-driven departments, we work to
                  bridge gaps, develop practical solutions and create
                  opportunities that respond to the needs of individuals
                  and communities.
                </p>

                <p>
                  From introducing young people to Artificial STEM and
                  emerging technologies to transforming waste into useful
                  resources and exploring innovative agricultural practices,
                  we are committed to building a better tomorrow.
                </p>
              </motion.div>

              <motion.div variants={reveal}>
                <Link
                  to="/join-the-change"
                  className="group mt-11 inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-emerald-700 to-emerald-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  Be part of the change
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </motion.div>

            {/* COMMITMENT */}
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="relative"
            >
              <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-emerald-200/50 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-52 w-52 rounded-full bg-emerald-200/40 blur-3xl" />

              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#103F3E] via-[#287C68] to-[#287C68] px-8 py-12 text-white sm:px-12 sm:py-16">
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
                <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />

                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">
                    Our commitment
                  </p>

                  <h3 className="mt-10 max-w-md text-4xl font-semibold leading-[1.2] tracking-tight sm:text-5xl">
                    Turning possibilities into
                    <span className="mt-2 block font-light italic text-emerald-200">
                      meaningful change.
                    </span>
                  </h3>

                  <p className="mt-8 max-w-sm text-base leading-8 text-white/80">
                    We empower people, nurture ideas, develop innovative
                    solutions and create opportunities for individuals
                    and communities to thrive.
                  </p>

                  <div className="mt-14 grid grid-cols-3 gap-5 border-t border-white/20 pt-9">
                    <div>
                      <GraduationCap className="mb-4 h-8 w-8 text-emerald-200" />
                      <p className="text-sm font-medium">Education</p>
                    </div>

                    <div>
                      <Leaf className="mb-4 h-8 w-8 text-emerald-200" />
                      <p className="text-sm font-medium">Environment</p>
                    </div>

                    <div>
                      <Sprout className="mb-4 h-8 w-8 text-emerald-200" />
                      <p className="text-sm font-medium">Agriculture</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* STATEMENT */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#E3F0E7] via-[#F7FAF7] to-[#E3F0E7] px-5 py-28 sm:px-8 lg:py-36">
          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 blur-3xl" />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative mx-auto max-w-5xl text-center"
          >
            <motion.div variants={reveal}>
              <Quote className="mx-auto mb-10 h-12 w-12 text-emerald-600" />
            </motion.div>

            <motion.p
              variants={reveal}
              className="text-lg font-semibold leading-[1.35] tracking-widest leading-relaxed text-[#103F3E]"
            >
              We are more than an organization.
              <span className="mt-2 block bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent">
                We are a force for positive change.
              </span>
            </motion.p>

            <motion.div
              variants={reveal}
              className="mx-auto mt-10 h-1 w-16 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400"
            />

            <motion.p
              variants={reveal}
              className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700"
            >
              The Change Force
            </motion.p>
          </motion.div>
        </section>

        {/* DEPARTMENTS */}
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-36">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mb-20 max-w-2xl"
            >
              <motion.p
                variants={reveal}
                className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700"
              >
                What we do
              </motion.p>

              <motion.h2
                variants={reveal}
                className="mt-6 text-2xl font-semibold leading-[1.2] tracking-tight text-[#103F3E] "
              >
                Three departments.
                <span className="block bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent">
                  One shared mission.
                </span>
              </motion.h2>

              <motion.p
                variants={reveal}
                className="mt-7 max-w-xl text-base leading-8 text-[#637C78]"
              >
                We focus on three areas where knowledge, innovation and
                collective action can create meaningful and lasting impact.
              </motion.p>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="grid gap-14 md:grid-cols-3 md:gap-12"
            >
              {pillars.map((pillar) => {
                const Icon = pillar.icon;

                return (
                  <motion.article
                    key={pillar.number}
                    variants={reveal}
                    className="group border-t border-emerald-100 pt-8 transition-colors duration-300 hover:border-emerald-500"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold tracking-[0.2em] text-emerald-600">
                        {pillar.number}
                      </span>

                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-700 transition-all duration-300 group-hover:scale-110 group-hover:from-emerald-600 group-hover:to-emerald-500 group-hover:text-white">
                        <Icon size={25} strokeWidth={1.5} />
                      </div>
                    </div>

                    <h3 className="mt-9 text-2xl font-semibold tracking-tight text-[#103F3E]">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm font-semibold text-emerald-700">
                      {pillar.subtitle}
                    </p>

                    <p className="mt-6 text-[15px] leading-[2] text-[#637C78]">
                      {pillar.description}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-x-4 gap-y-3">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-gradient-to-r from-emerald-50 to-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* MISSION & VISION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#103F3E] via-[#287C68] to-[#287C68] px-5 py-24 text-white sm:px-8 lg:py-36">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-300/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-emerald-200/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mb-20 max-w-2xl"
            >
              <motion.p
                variants={reveal}
                className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200"
              >
                Our direction
              </motion.p>

              <motion.h2
                variants={reveal}
                className="mt-6 text-4xl font-semibold leading-[1.2] tracking-tight sm:text-5xl"
              >
                Driven by purpose.
                <span className="mt-2 block font-light italic text-emerald-200">
                  Guided by vision.
                </span>
              </motion.h2>
            </motion.div>

            <div className="grid gap-16 md:grid-cols-2 md:gap-24">
              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                className="border-t border-white/20 pt-9"
              >
                <Target className="h-9 w-9 text-emerald-200" />

                <p className="mt-9 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                  Our mission
                </p>

                <h3 className="mt-6 max-w-xl text-2xl font-medium leading-[1.65] text-white sm:text-3xl">
                  To empower people, nurture talents, protect the environment,
                  and advance agricultural innovation through practical
                  solutions and sustainable opportunities.
                </h3>
              </motion.div>

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                className="border-t border-white/20 pt-9"
              >
                <Globe2 className="h-9 w-9 text-emerald-200" />

                <p className="mt-9 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                  Our vision
                </p>

                <h3 className="mt-6 max-w-xl text-2xl font-medium leading-[1.65] text-white sm:text-3xl">
                  To create a society where individuals reach their potential,
                  communities thrive, and innovative solutions drive
                  sustainable development.
                </h3>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="bg-gradient-to-br from-[#F7FAF7] via-white to-[#E3F0E7] px-5 py-24 sm:px-8 lg:py-36">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mb-20 max-w-2xl"
            >
              <motion.p
                variants={reveal}
                className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700"
              >
                What we stand for
              </motion.p>

              <motion.h2
                variants={reveal}
                className="mt-6 text-4xl font-semibold leading-[1.2] tracking-tight text-[#103F3E] sm:text-5xl"
              >
                The values behind
                <span className="block bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent">
                  everything we do.
                </span>
              </motion.h2>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="grid gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-4"
            >
              {values.map(({ icon: Icon, title, description }) => (
                <motion.div
                  key={title}
                  variants={reveal}
                  className="group"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-emerald-100 text-emerald-700 transition-all duration-300 group-hover:-translate-y-1 group-hover:from-emerald-600 group-hover:to-emerald-500 group-hover:text-white">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <h3 className="text-lg font-semibold text-[#103F3E]">
                    {title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.9] text-[#637C78]">
                    {description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="mx-auto max-w-7xl"
          >
            <CallToAction
              title="Be part of the change we want to see."
              description="Your ideas, skills, partnership, and support can help us empower people, protect the environment, advance agricultural innovation, and build stronger communities. Join The Change Force."
              to="/join-the-change"
              linkText="Become part of the movement"
            />
          </motion.div>
        </section>

      </main>
    </>
  );
}
