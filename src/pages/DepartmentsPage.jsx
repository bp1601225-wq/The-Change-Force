
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Recycle,
  Sprout,
  ArrowRight,
  Lightbulb,
  Users,
  Globe2,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import PageHeader from '../components/ui/PageHeader.jsx';
import { reveal as sharedReveal } from '../utils/utils.js';

const departments = [
  {
    title: 'Educational Impact',
    description:
      'Empowering young people through talent development, STEM education, technology awareness, and practical learning.',
    path: '/departments/educational-impact',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85',
    icon: GraduationCap,
    number: '01',
  },
  {
    title: 'Environmental Impact',
    description:
      'Reducing waste, protecting the environment, and building sustainable communities through practical initiatives.',
    path: '/departments/environmental-impact',
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85',
    icon: Recycle,
    number: '02',
  },
  {
    title: 'Agricultural Innovation',
    description:
      'Exploring innovative, climate-resilient, and smart agricultural solutions for resilient food systems.',
    path: '/departments/agricultural-innovation',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85',
    icon: Sprout,
    number: '03',
  },
];

const principles = [
  {
    icon: Users,
    title: 'People-centred development',
    description:
      'We place individuals and communities at the heart of the work we do.',
  },
  {
    icon: Lightbulb,
    title: 'Practical innovation',
    description:
      'We encourage ideas and solutions that respond to real-world challenges.',
  },
  {
    icon: Globe2,
    title: 'Sustainable impact',
    description:
      'We pursue initiatives that contribute to stronger communities and a better future.',
  },
];

const gallery = [
  {
    image:
      'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1000&q=85',
    title: 'Learning and opportunity',
    category: 'Education',
  },
  {
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=85',
    title: 'Protecting our environment',
    category: 'Environment',
  },
  {
    image:
      'https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=1000&q=85',
    title: 'Growing sustainable futures',
    category: 'Agriculture',
  },
];

export default function DepartmentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our departments"
        title="Our Departments"
        description="Through our three impact-driven departments, The Change Force works to empower individuals, address environmental challenges, and explore innovative agricultural solutions."
      />

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <motion.div
            {...sharedReveal()}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              <Target className="h-4 w-4" />
              Our areas of impact
            </span>

            <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-tight text-[#103F3E] sm:text-5xl">
              Three departments.
              <span className="mt-2 block font-serif font-normal italic text-emerald-700">
                One shared purpose.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#637C78]">
              Meaningful development requires action across different
              areas of society. Our departments focus on education,
              environmental responsibility, and agricultural innovation
              to create opportunities and support sustainable communities.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#637C78]">
              Each department has a distinct focus, but all contribute
              to one vision: a future where people, ideas, and communities thrive.
            </p>

            <Link
              to="/about"
              className="group mt-9 inline-flex items-center gap-3 text-sm font-bold text-emerald-800 transition hover:text-amber-600"
            >
              Discover who we are
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            {...sharedReveal(0.2)}
            className="relative"
          >
            <img
          src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=85"/>

            <div className="absolute -bottom-7 left-5 max-w-[290px] border-l-4 border-amber-500 bg-[#103F3E] p-6 text-white shadow-xl sm:left-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                The Change Force
              </p>
              <p className="mt-3 font-serif text-2xl leading-snug">
                Creating opportunities. Inspiring solutions.
              </p>
            </div>

            <div className="absolute -right-3 -top-3 -z-10 h-full w-full rounded-2xl border border-emerald-200 sm:-right-5 sm:-top-5" />
          </motion.div>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="relative overflow-hidden bg-[#F7F9F6] px-5 py-24 sm:px-8 lg:py-32">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            {...sharedReveal()}
            className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-amber-500" />
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
                  What we focus on
                </span>
              </div>

              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-[#103F3E] sm:text-5xl lg:text-6xl">
                Explore our
                <span className="block font-serif font-normal italic text-emerald-700">
                  departments.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-base leading-8 text-[#637C78]">
              Three areas of focus. One shared commitment to creating
              opportunities, inspiring innovation and building a
              sustainable future.
            </p>
          </motion.div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((department, index) => {
              const Icon = department.icon;

              return (
                <motion.article
                  key={department.title}
                  {...sharedReveal(index * 0.12)}
                  whileHover={{ y: -7 }}
                  className="group overflow-hidden border border-[#E2EAE3] bg-white transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={department.image}
                      alt={department.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#103F3E]/70 to-transparent" />

                    <span className="absolute bottom-5 left-6 text-sm font-bold tracking-widest text-white">
                      {department.number}
                    </span>

                    <div className="absolute bottom-4 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-emerald-800">
                      <Icon size={21} />
                    </div>
                  </div>

                  <div className="p-7 sm:p-8">
                    <h3 className="text-xl font-semibold text-[#103F3E]">
                      {department.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#637C78]">
                      {department.description}
                    </p>

                    <Link
                      to={department.path}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 transition-all group-hover:gap-3 group-hover:text-amber-600"
                    >
                      Explore department
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* IMPACT GALLERY */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...sharedReveal()}
            className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-amber-500" />
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
                  Our areas of action
                </span>
              </div>

              <h2 className="mt-6 text-4xl font-semibold tracking-tight text-[#103F3E] sm:text-5xl">
                Change in action.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#637C78]">
              From education to environmental responsibility and agriculture,
              we believe meaningful change begins with action.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {gallery.map((item, index) => (
              <motion.div
                key={item.title}
                {...sharedReveal(index * 0.12)}
                className="group relative h-[340px] overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102D25]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 p-7 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                    {item.category}
                  </p>

                  <h3 className="mt-3 font-serif text-2xl">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SHARED PRINCIPLES */}
      <section className="relative overflow-hidden bg-[#F7F9F6] px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
          <motion.div {...sharedReveal()}>
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-amber-500" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
                What connects us
              </span>
            </div>

            <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-tight text-[#103F3E] sm:text-5xl">
              Different focus areas.
              <span className="mt-2 block font-serif font-normal italic text-emerald-700">
                Shared values.
              </span>
            </h2>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#637C78]">
              While our departments address different challenges, they
              operate around a common commitment to people, innovation
              and sustainable development.
            </p>

            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-3 text-sm font-bold text-emerald-800 transition-colors hover:text-amber-600"
            >
              Discover who we are
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </motion.div>

          <div className="divide-y divide-emerald-900/10">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.div
                  key={principle.title}
                  {...sharedReveal(index * 0.12)}
                  className="group flex gap-5 py-7 first:pt-0 last:pb-0 sm:gap-7"
                >
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#E3F0E7] text-emerald-800 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-emerald-700 group-hover:text-white">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-semibold tracking-widest text-amber-600">
                        0{index + 1}
                      </span>

                      <h3 className="text-lg font-semibold text-[#103F3E]">
                        {principle.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-7 text-[#637C78]">
                      {principle.description}
                    </p>
                  </div>

                  <ArrowRight className="mt-2 h-5 w-5 flex-shrink-0 text-emerald-700/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-amber-600" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative isolate overflow-hidden bg-[#103F3E] px-5 py-24 text-white sm:px-8 lg:py-32">
        <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-emerald-400/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-emerald-400/15 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            {...sharedReveal()}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mb-8 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-amber-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
                Be part of the change
              </span>
              <span className="h-px w-8 bg-amber-400" />
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your contribution can
              <span className="mt-2 block font-light italic text-[#E3F0E7]">
                make a difference.
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              Join us in supporting education, protecting the environment,
              and exploring innovative agricultural solutions for a
              sustainable future.
            </p>

            <Link
              to="/join-the-change"
              className="group mt-11 inline-flex items-center gap-4 rounded-full bg-amber-400 px-8 py-4 text-sm font-bold text-[#103F3E] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
            >
              Join The Change
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <div className="mx-auto mt-16 h-px max-w-xs bg-gradient-to-r from-transparent via-white/30 to-transparent" />

            <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.3em] text-white/40">
              Together, we create lasting impact.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
