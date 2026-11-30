
import {
  ArrowRight,
  ArrowUpRight,
  HandHeart,
  HeartHandshake,
  Leaf,
  Users,
  GraduationCap,
  Sprout,
  Globe2,
  CheckCircle2,
  Sparkles,
  Target,
  Lightbulb,
} from 'lucide-react';

import CallToAction from '../components/ui/CallToAction.jsx';
import JoinForm from '../components/ui/JoinForm.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

const opportunities = [
  {
    number: '01',
    title: 'Partner With Us',
    subtitle: 'Stronger together.',
    description:
      'Collaborate with us to explore and implement projects that address community needs and create meaningful impact.',
    action: 'Explore partnership',
    icon: HandHeart,
  },
  {
    number: '02',
    title: 'Support Our Initiatives',
    subtitle: 'Make your contribution count.',
    description:
      'Help us mobilize the resources, knowledge, and expertise needed to advance our work in education, environmental sustainability, and agricultural innovation.',
    action: 'Support our work',
    icon: HeartHandshake,
  },
  {
    number: '03',
    title: 'Volunteer With Us',
    subtitle: 'Your skills can make a difference.',
    description:
      'Contribute your time, skills, and creativity to initiatives that strengthen communities and create lasting opportunities.',
    action: 'Become a volunteer',
    icon: Users,
  },
  {
    number: '04',
    title: 'Donate',
    subtitle: 'Invest in meaningful change.',
    description:
      'Support our work through donations that help provide resources and advance initiatives that create sustainable change.',
    action: 'Make a donation',
    icon: Leaf,
  },
];

const impactAreas = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Nurturing talent and equipping the next generation.',
  },
  {
    icon: Globe2,
    title: 'Environment',
    description: 'Building cleaner and more sustainable communities.',
  },
  {
    icon: Sprout,
    title: 'Agriculture',
    description: 'Encouraging innovation and resilient food systems.',
  },
];

const reasons = [
  {
    icon: Target,
    number: '01',
    title: 'Purpose-driven work',
    description:
      'Be part of initiatives that respond to real challenges and create meaningful opportunities.',
  },
  {
    icon: Lightbulb,
    number: '02',
    title: 'Ideas into action',
    description:
      'Bring your experience, creativity, and perspective to practical solutions.',
  },
  {
    icon: Users,
    number: '03',
    title: 'Collective impact',
    description:
      'Connect with individuals and organizations working towards a shared vision.',
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function JoinPage() {
  return (
    <>
      <PageHeader
        eyebrow="Join The Change"
        title="Together, We Can Make a Difference."
        description="Meaningful change begins when people come together around a shared purpose. At The Change Force, everyone has something valuable to contribute — an idea, a skill, a resource, a partnership, or a willingness to make a difference."
      />

      <main className="overflow-hidden bg-white text-[#103F3E]">

        {/* INTRODUCTION */}
        <section className="relative px-5 py-24 sm:px-8 lg:py-32">
          <div className="pointer-events-none absolute right-0 top-16 h-80 w-80 rounded-full bg-[#E3F0E7] blur-[100px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-[1.1fr_0.9fr]">

            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#287C68]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#287C68]">
                  Your contribution matters
                </span>
              </div>

              <h2 className="max-w-2xl text-[2.65rem] font-medium leading-[1.12] tracking-[-0.045em] text-[#103F3E] sm:text-5xl lg:text-[4.2rem]">
                Change is never a{' '}
                <span className="font-serif italic text-[#287C68]">
                  solo effort.
                </span>
              </h2>

              <p className="mt-8 max-w-xl text-[15px] leading-8 text-[#637C78] sm:text-base">
                Everyone has something valuable to contribute — an idea,
                a skill, a resource, a partnership, or simply the willingness
                to make a difference.
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-8 text-[#637C78] sm:text-base">
                We welcome individuals and organizations who share our
                commitment to education, environmental sustainability,
                and agricultural innovation.
              </p>

              <a
                href="#get-involved"
                className="group mt-9 inline-flex items-center gap-4 border-b border-[#D6E2DA] pb-3 text-sm font-semibold text-[#103F3E] transition-all duration-300 hover:gap-6"
              >
                Discover how to get involved
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="relative lg:pl-8">
              <div className="absolute -right-5 -top-8 h-36 w-36 rounded-full bg-[#E3F0E7]" />

              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#637C78]">
                    Our areas of impact
                  </span>
                  <Sparkles className="h-5 w-5 text-[#287C68]" />
                </div>

                <div className="divide-y divide-[#D6E2DA] border-y border-[#D6E2DA]">
                  {impactAreas.map(({ icon: Icon, title, description }, index) => (
                    <div
                      key={title}
                      className="group flex items-center gap-6 py-7 transition-all duration-300"
                    >
                      <span className="w-6 text-xs font-medium text-[#637C78]">
                        0{index + 1}
                      </span>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E3F0E7] text-[#287C68] transition-colors duration-300 group-hover:bg-[#E3F0E7]">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-[#103F3E]">
                          {title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-[#637C78]">
                          {description}
                        </p>
                      </div>

                      <ArrowUpRight className="ml-auto h-4 w-4 text-[#637C78] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#287C68]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* OPPORTUNITIES */}
        <section
          id="get-involved"
          className="scroll-mt-24 bg-[#F7FAF7] px-5 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mb-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="mb-7 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#287C68]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#287C68]">
                    Ways to get involved
                  </span>
                </div>

                <h2 className="text-4xl font-medium leading-[1.13] tracking-[-0.04em] text-[#103F3E] sm:text-5xl lg:text-[3.7rem]">
                  Your contribution.
                  <br />
                  <span className="font-serif italic text-[#287C68]">
                    Our shared future.
                  </span>
                </h2>
              </div>

              <p className="max-w-md text-[15px] leading-8 text-[#637C78]">
                There is more than one way to make a difference. Find the
                opportunity that speaks to your passion, experience, and
                capacity to contribute.
              </p>
            </div>

            <div className="grid gap-x-16 gap-y-16 md:grid-cols-2">
              {opportunities.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.number}
                    className="group relative border-t border-[#D6E2DA] pt-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#637C78]">
                        {item.number}
                      </span>

                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#287C68] transition-all duration-300 group-hover:bg-[#E3F0E7]">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                    </div>

                    <h3 className="mt-7 text-2xl font-semibold tracking-tight text-[#103F3E] sm:text-[1.8rem]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-[#637C78]">
                      {item.subtitle}
                    </p>

                    <p className="mt-5 max-w-lg text-[14px] leading-7 text-[#637C78] sm:text-[15px]">
                      {item.description}
                    </p>

                    <a
                      href={item.number === '04' ? '/donate' : '#join-form'}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#287C68] transition-all duration-300 hover:gap-4"
                    >
                      {item.action}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <div className="absolute -top-px left-0 h-[2px] w-0 bg-[#287C68] transition-all duration-500 group-hover:w-16" />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY JOIN */}
        <section className="relative px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-[0.9fr_1.1fr]">

            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#287C68]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#287C68]">
                  Why join us?
                </span>
              </div>

              <h2 className="max-w-lg text-4xl font-medium leading-[1.13] tracking-[-0.04em] text-[#103F3E] sm:text-5xl">
                Be part of something{' '}
                <span className="font-serif italic text-[#287C68]">
                  bigger.
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-[15px] leading-8 text-[#637C78]">
                Joining The Change Force means becoming part of a collective
                effort to create opportunities, solve problems, and contribute
                to a more sustainable future.
              </p>

              <div className="mt-9 space-y-5">
                {[
                  'Contribute to meaningful community initiatives.',
                  'Share your knowledge, experience, and expertise.',
                  'Support practical and sustainable solutions.',
                  'Build connections around a shared purpose.',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-[18px] w-[18px] shrink-0 text-[#287C68]" />
                    <p className="text-sm leading-7 text-[#637C78]">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
              {reasons.map(({ icon: Icon, number, title, description }, index) => (
                <div
                  key={title}
                  className={`${index === 2 ? 'sm:col-span-2 sm:max-w-[75%]' : ''} group`}
                >
                  <div className="mb-6 flex items-center justify-between border-b border-[#D6E2DA] pb-5">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#637C78]">
                      {number}
                    </span>

                    <Icon
                      className="h-5 w-5 text-[#287C68]"
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-[#103F3E]">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#637C78]">
                    {description}
                  </p>

                  <div className="mt-6 h-[2px] w-8 bg-[#E3F0E7] transition-all duration-500 group-hover:w-16" />
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* JOIN FORM */}
        <section
          id="join-form"
          className="scroll-mt-24 bg-[#F7FAF7] px-5 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <div className="mb-7 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#287C68]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#287C68]">
                    Take the next step
                  </span>
                </div>

                <h2 className="max-w-xl text-4xl font-medium leading-[1.13] tracking-[-0.04em] text-[#103F3E] sm:text-5xl">
                  Let's start a{' '}
                  <span className="font-serif italic text-[#287C68]">
                    conversation.
                  </span>
                </h2>
              </div>

              <p className="max-w-md text-[15px] leading-8 text-[#637C78] lg:justify-self-end">
                Tell us how you would like to contribute. Share your interests
                and let's explore the possibilities of working together.
              </p>
            </div>

            <div className="mx-auto max-w-5xl">
              <JoinForm />
            </div>

          </div>
        </section>

      

      </main>
    </>
  );
}
