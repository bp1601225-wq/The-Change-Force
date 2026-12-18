
import { motion } from 'framer-motion';
import {
  ArrowRight,
  HeartHandshake,
  Sparkles,
  Sprout,
  Users,
  GraduationCap,
  Truck,
  Wrench,
  HandHeart,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import PageHeader from '../components/ui/PageHeader.jsx';
import { reveal } from '../utils/utils.js';

const supportAreas = [
  { title: 'Educational initiatives', icon: Users },
  { title: 'Environmental sustainability', icon: Sparkles },
  { title: 'Agricultural innovation', icon: Sprout },
  { title: 'Community development', icon: HeartHandshake },
];

const donationUses = [
  {
    title: 'Learning materials',
    description: 'Books, educational resources and training materials.',
    icon: GraduationCap,
  },
  {
    title: 'Programme activities',
    description: 'Workshops, community projects and outreach activities.',
    icon: HandHeart,
  },
  {
    title: 'Equipment and supplies',
    description: 'Tools, seedlings and materials needed for practical projects.',
    icon: Wrench,
  },
  {
    title: 'Project logistics',
    description: 'Transportation and other essential costs involved in delivering programmes.',
    icon: Truck,
  },
];

export default function DonatePage() {
  return (
    <>
      <PageHeader
        eyebrow="Make a Contribution"
        title="Support The Change Force"
        description="Your generosity helps turn ideas into action and create lasting opportunities for communities."
      />

      <main className="overflow-hidden bg-white">

        {/* INTRODUCTION */}
        <section className="px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

            <motion.div {...reveal()}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#287C68]">
                Your support matters
              </p>

              <h2 className="mt-5 max-w-xl text-4xl font-medium leading-tight tracking-tight text-[#103F3E] sm:text-5xl">
                Good ideas need resources to{' '}
                <span className="font-serif italic text-[#287C68]">
                  grow.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-[15px] leading-8 text-[#637C78]">
                Running meaningful programmes requires funding.
                Your contribution helps us access the materials,
                equipment, people and resources needed to deliver
                our work in education, environment, agriculture
                and community development.
              </p>

              <Link
                to="/join-the-change"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#D6E2DA] pb-3 text-sm font-semibold text-[#103F3E] transition-all hover:gap-5 hover:border-[#287C68] hover:text-[#287C68]"
              >
                Discuss a contribution
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div {...reveal(0.2)} className="relative">
              <img
                src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85"
                alt="Community members working together"
                className="h-[360px] w-full rounded-2xl object-cover sm:h-[460px]"
              />

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#103F3E]/40 to-transparent" />

              <div className="absolute bottom-6 left-6 rounded-xl border-l-2 border-[#D5B66A] bg-[#103F3E]/90 px-5 py-4 text-white backdrop-blur">
                <p className="text-xs uppercase tracking-widest text-white/70">
                  Invest in change
                </p>
                <p className="mt-1 font-serif text-xl">
                  Every contribution counts.
                </p>
              </div>
            </motion.div>

          </div>
        </section>

        {/* WHERE SUPPORT GOES */}
        <section className="bg-[#F7FAF7] px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">

            <motion.div {...reveal()} className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#287C68]">
                Where your support goes
              </p>

              <h2 className="mt-4 text-3xl font-medium tracking-tight text-[#103F3E] sm:text-4xl">
                Helping our initiatives move forward.
              </h2>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-2">
              {supportAreas.map(({ title, icon: Icon }, index) => (
                <motion.div
                  key={title}
                  {...reveal(index * 0.12)}
                  className="flex items-center gap-5 border-t border-[#D6E2DA] py-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E3F0E7] text-[#287C68]">
                    <Icon className="h-5 w-5" />
                  </span>

                  <h3 className="font-semibold text-[#103F3E]">
                    {title}
                  </h3>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* WHAT DONATIONS HELP PAY FOR */}
        <section className="px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">

            <motion.div {...reveal()} className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#287C68]">
                Putting contributions to work
              </p>

              <h2 className="mt-4 text-3xl font-medium tracking-tight text-[#103F3E] sm:text-4xl">
                What your donations help cover.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#637C78]">
                Delivering projects takes more than good intentions.
                Contributions help meet the practical costs of making
                our programmes happen.
              </p>
            </motion.div>

            <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {donationUses.map(({ title, description, icon: Icon }, index) => (
                <motion.article
                  key={title}
                  {...reveal(index * 0.12)}
                  className="border-t border-[#D6E2DA] pt-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E3F0E7] text-[#287C68]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-[#103F3E]">
                    {title}
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-7 text-[#637C78]">
                    {description}
                  </p>
                </motion.article>
              ))}
            </div>

          </div>
        </section>

        {/* DONATION TYPES */}
        <section className="bg-[#F7FAF7] px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">

            <motion.div {...reveal()} className="mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#287C68]">
                Ways to give
              </p>

              <h2 className="mt-4 text-3xl font-medium tracking-tight text-[#103F3E] sm:text-4xl">
                Every act of generosity matters.
              </h2>
            </motion.div>

            <div className="grid gap-10 md:grid-cols-2">
              <motion.article
                {...reveal(0.1)}
                className="border-t border-[#D6E2DA] pt-6"
              >
                <h3 className="text-xl font-semibold text-[#103F3E]">
                  One-time contribution
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-7 text-[#637C78]">
                  Make a single donation towards our programmes,
                  projects or immediate needs.
                </p>
              </motion.article>

              <motion.article
                {...reveal(0.2)}
                className="border-t border-[#D6E2DA] pt-6"
              >
                <h3 className="text-xl font-semibold text-[#103F3E]">
                  Regular contribution
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-7 text-[#637C78]">
                  Provide ongoing support that helps us plan and
                  sustain long-term initiatives.
                </p>
              </motion.article>
            </div>

          </div>
        </section>

        {/* DONATE CTA */}
        <section className="bg-[#103F3E] px-5 py-20 text-white sm:px-8 lg:py-24">
          <motion.div
            {...reveal()}
            className="mx-auto max-w-4xl text-center"
          >
            <HeartHandshake className="mx-auto h-10 w-10 text-[#D5B66A]" />

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8D4C6]">
              Be part of the change
            </p>

            <h2 className="mt-5 text-3xl font-medium leading-tight sm:text-5xl">
              Help us turn potential into progress.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70">
              Interested in supporting our work? Get in touch
              with The Change Force to discuss how you can contribute.
            </p>

            <Link
              to="/join-the-change"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#103F3E] transition-colors hover:bg-[#E3F0E7]"
            >
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </section>

      </main>
    </>
  );
}
