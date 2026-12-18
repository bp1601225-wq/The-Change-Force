
import {
  ArrowRight,
  ArrowUpRight,
  HandHeart,
  HeartHandshake,
  Leaf,
  Users,
  GraduationCap,
  Globe2,
  Sprout,
  Target,
  Lightbulb,
} from 'lucide-react';

import { motion } from 'framer-motion';
import { reveal } from '../utils/utils.js';

import JoinForm from '../components/ui/JoinForm.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

const opportunities = [
  {
    number: '01',
    title: 'Partner With Us',
    description: 'Build meaningful collaborations and create lasting impact.',
    action: 'Explore partnership',
    icon: HandHeart,
  },
  {
    number: '02',
    title: 'Support Our Initiatives',
    description: 'Help provide the resources that move our work forward.',
    action: 'Support our work',
    icon: HeartHandshake,
  },
  {
    number: '03',
    title: 'Volunteer With Us',
    description: 'Share your time, skills and ideas with our community.',
    action: 'Become a volunteer',
    icon: Users,
  },
  {
    number: '04',
    title: 'Donate',
    description: 'Invest in opportunities and sustainable change.',
    action: 'Make a donation',
    icon: Leaf,
  },
];

const impactAreas = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Learning and opportunity.',
  },
  {
    icon: Globe2,
    title: 'Environment',
    description: 'Protecting our surroundings.',
  },
  {
    icon: Sprout,
    title: 'Agriculture',
    description: 'Growing sustainable solutions.',
  },
];

const reasons = [
  {
    icon: Target,
    title: 'Meaningful work',
    description: 'Contribute to initiatives that address real challenges.',
  },
  {
    icon: Lightbulb,
    title: 'Ideas into action',
    description: 'Turn your knowledge and creativity into practical solutions.',
  },
  {
    icon: Users,
    title: 'Collective impact',
    description: 'Work alongside others towards a shared purpose.',
  },
];

export default function JoinPage() {
  return (
    <>
      <PageHeader
        eyebrow="Join The Change"
        title="Together, We Can Make a Difference."
        description="Bring your ideas, skills and passion. There is a place for everyone in creating meaningful change."
      />

      <main className="overflow-hidden bg-white text-[#103F3E]">

        {/* INTRODUCTION */}
        <section className="px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

            <motion.div {...reveal()}>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#287C68]">
                Your contribution matters
              </span>

              <motion.h2
                {...reveal(0.1)}
                className="mt-6 max-w-xl text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              >
                Change is never a{' '}
                <span className="font-serif italic text-[#287C68]">
                  solo effort.
                </span>
              </motion.h2>

              <motion.p
                {...reveal(0.2)}
                className="mt-6 max-w-lg text-[15px] leading-8 text-[#637C78]"
              >
                Everyone has something to contribute. Whether it is your
                time, skills, ideas or resources, there is a place for you
                to make a difference.
              </motion.p>

              <motion.div {...reveal(0.3)}>
                <a
                  href="#get-involved"
                  className="mt-8 inline-flex items-center gap-3 border-b border-[#D6E2DA] pb-3 text-sm font-semibold transition-all hover:gap-5"
                >
                  Discover how to get involved
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              {...reveal(0.2)}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85"
                alt="Community volunteering and collaboration"
                className="h-[360px] w-full rounded-2xl object-cover brightness-90 sm:h-[460px]"
              />

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#103F3E]/30 to-transparent" />

              <div className="absolute bottom-6 left-6 rounded-xl border-l-2 border-[#D5B66A] bg-[#103F3E]/90 px-5 py-4 text-white backdrop-blur">
                <p className="text-xs uppercase tracking-widest text-white/70">
                  One shared purpose
                </p>
                <p className="mt-1 font-serif text-xl">
                  Creating change together.
                </p>
              </div>
            </motion.div>

          </div>
        </section>

        {/* IMPACT AREAS */}
        <section className="bg-[#F7FAF7] px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl">

            <motion.div {...reveal()} className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#287C68]">
                Where your contribution goes
              </span>

              <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
                Three pathways. One purpose.
              </h2>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-3">
              {impactAreas.map(({ icon: Icon, title, description }, index) => (
                <motion.div
                  key={title}
                  {...reveal(index * 0.15)}
                  className="flex items-center gap-5 border-t border-[#D6E2DA] py-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E3F0E7] text-[#287C68]">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-[#637C78]">
                      {description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* OPPORTUNITIES */}
        <section
          id="get-involved"
          className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">

            <motion.div {...reveal()} className="mb-14 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#287C68]">
                Ways to get involved
              </span>

              <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Find your way to{' '}
                <span className="font-serif italic text-[#287C68]">
                  make a difference.
                </span>
              </h2>
            </motion.div>

            <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
              {opportunities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.number}
                    {...reveal(index * 0.15)}
                    className="group relative border-t border-[#D6E2DA] pt-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-widest text-[#637C78]">
                        {item.number}
                      </span>

                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7FAF7] text-[#287C68] transition-colors group-hover:bg-[#E3F0E7]">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-7 text-[#637C78]">
                      {item.description}
                    </p>

                    <a
                      href={item.number === '04' ? '/donate' : '#join-form'}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#287C68] transition-all hover:gap-4"
                    >
                      {item.action}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <div className="absolute -top-px left-0 h-[2px] w-0 bg-[#287C68] transition-all duration-500 group-hover:w-16" />
                  </motion.article>
                );
              })}
            </div>

          </div>
        </section>

        {/* WHY JOIN */}
        <section className="bg-[#F7FAF7] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

            <motion.div
              {...reveal()}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85"
                alt="Green forest representing environmental sustainability"
                className="h-[360px] w-full rounded-2xl object-cover sm:h-[460px]"
              />

              <div className="absolute inset-0 rounded-2xl bg-[#103F3E]/15" />
            </motion.div>

            <motion.div {...reveal(0.15)}>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#287C68]">
                Why join us?
              </span>

              <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Be part of something{' '}
                <span className="font-serif italic text-[#287C68]">
                  bigger.
                </span>
              </h2>

              <p className="mt-5 text-[15px] leading-8 text-[#637C78]">
                Join a collective effort to create opportunities,
                solve problems and build a more sustainable future.
              </p>

              <div className="mt-9 space-y-7">
                {reasons.map(({ icon: Icon, title, description }, index) => (
                  <motion.div
                    key={title}
                    {...reveal(index * 0.15)}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3F0E7] text-[#287C68]">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>

                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#637C78]">
                        {description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </section>

        {/* JOIN FORM */}
        <section
          id="join-form"
          className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">

            <motion.div {...reveal()} className="mb-12 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#287C68]">
                Take the next step
              </span>

              <h2 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl">
                Let's start a{' '}
                <span className="font-serif italic text-[#287C68]">
                  conversation.
                </span>
              </h2>

              <p className="mt-5 text-[15px] leading-8 text-[#637C78]">
                Tell us how you would like to contribute.
                We would love to hear from you.
              </p>
            </motion.div>

            <motion.div
              {...reveal(0.15)}
              className="mx-auto max-w-5xl"
            >
              <JoinForm />
            </motion.div>

          </div>
        </section>

      </main>
    </>
  );
}
