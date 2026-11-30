import { motion } from 'framer-motion';
import { ArrowRight, HeartHandshake, Sparkles, Sprout, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

import PageHeader from '../components/ui/PageHeader.jsx';

const supportAreas = [
  { title: 'Educational initiatives', icon: Users },
  { title: 'Environmental sustainability', icon: Sparkles },
  { title: 'Agricultural innovation', icon: Sprout },
  { title: 'Community development', icon: HeartHandshake },
];

export default function DonatePage() {
  return (
    <>
      <PageHeader
        eyebrow="Donate"
        title="Support The Change Force"
        description="Your support can create meaningful change."
      />

      <main className="bg-white">
        <motion.section
          aria-labelledby="donate-intro-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="px-5 py-20 sm:px-8 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#287C68]">
                How support helps
              </p>
              <h2
                id="donate-intro-title"
                className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[#103F3E] sm:text-4xl"
              >
                Your support can create meaningful change.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#637C78]">
                Donations can help The Change Force advance educational
                programs, environmental initiatives, agricultural innovation,
                and community-centered development work.
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#637C78]">
                This site does not currently include a payment gateway, so the
                donation structure is intentionally set up for integration
                when an approved payment provider is selected.
              </p>

              <Link
                to="/join-the-change"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#D6E2DA] pb-2 text-sm font-semibold text-[#103F3E] transition-colors hover:border-[#287C68] hover:text-[#287C68]"
              >
                Partner with us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <ul className="divide-y divide-[#D6E2DA] border-y border-[#D6E2DA]">
              {supportAreas.map(({ title, icon: Icon }, index) => (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="flex items-center gap-5 py-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E3F0E7] text-[#287C68]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-base font-medium text-[#103F3E]">
                    {title}
                  </span>
                  <span className="ml-auto text-xs font-semibold tracking-widest text-[#637C78]">
                    0{index + 1}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.section>

        <section className="bg-[#F7FAF7] px-5 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#287C68]">
              Donation options
            </p>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              <article className="border-t border-[#D6E2DA] pt-6">
                <h3 className="text-xl font-semibold text-[#103F3E]">
                  One-time donation
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[#637C78]">
                  A single contribution to support immediate project work and
                  outreach.
                </p>
              </article>
              <article className="border-t border-[#D6E2DA] pt-6">
                <h3 className="text-xl font-semibold text-[#103F3E]">
                  Monthly donation
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[#637C78]">
                  A recurring contribution to sustain long-term initiatives
                  across education, environment, and agriculture.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
