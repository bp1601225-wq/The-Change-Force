
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Recycle,
  Sprout,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Users,
  Globe2,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import DepartmentCard from '../components/ui/DepartmentCard.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

const departments = [
  {
    title: 'Educational Impact',
    description:
      'Empowering young people through talent development, STEM education, technology awareness, and practical learning.',
    path: '/departments/educational-impact',
    accentClass: 'emerald',
    icon: GraduationCap,
  },
  {
    title: 'Environmental Impact',
    description:
      'Reducing waste, protecting the environment, and building sustainable communities through practical initiatives.',
    path: '/departments/environmental-impact',
    accentClass: 'sky',
    icon: Recycle,
  },
  {
    title: 'Agricultural Innovation',
    description:
      'Exploring innovative, climate-resilient, and smart agricultural solutions for resilient food systems.',
    path: '/departments/agricultural-innovation',
    accentClass: 'amber',
    icon: Sprout,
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

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function DepartmentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our departments"
        title="Our Departments"
        description="Through our three impact-driven departments, The Change Force works to empower individuals, address environmental challenges, and explore innovative agricultural solutions."
      />

      {/* Introduction */}
      <section className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8 ">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-emerald-50 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]
        ">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              <Target className="h-4 w-4" />
              Our areas of impact
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-slate-950">
              Three departments.
              <span className="block text-emerald-600">
                One shared purpose.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Meaningful development requires action across different areas
              of society. Our departments focus on education, environmental
              responsibility, and agricultural innovation to create
              opportunities and support sustainable communities.
            </p>

            <p className="mt-4 max-w-xl leading-7 text-slate-500">
              Each department has a distinct focus, but all contribute to
              one vision: a future where people, ideas, and communities thrive.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white sm:p-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                The Change Force
              </span>

              <h3 className="mt-8 text-3xl font-black leading-tight sm:text-4xl">
                Creating opportunities.
                <span className="block text-emerald-400">
                  Inspiring solutions.
                </span>
                <span className="block">Building a better future.</span>
              </h3>



              <div className="mt-10 space-y-5 pt-7">
                {departments.map((department, index) => {
                  const Icon = department.icon;

                  return (
                    <div key={department.title} className="flex items-center gap-4">
                      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center  text-emerald-300 ">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">
                          {department.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          Impact pillar 0{index + 1}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="absolute -bottom-4 -right-3 -z-10 h-full w-full rounded-[2rem] border-2 border-emerald-200" />
          </motion.div>
        </div>
      </section>


{/* DEPARTMENTS */}
<section className="relative overflow-hidden bg-gradient-to-br from-[#F7FAF7] via-white to-[#E3F0E7] px-5 py-24 sm:px-8 lg:py-32">
  <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl" />

  <div className="relative mx-auto max-w-7xl">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      className="mb-20 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-9 bg-amber-500" />
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
            What we focus on
          </span>
        </div>

        <h2 className="mt-6 text-4xl font-semibold leading-[1.15] tracking-tight text-[#103F3E] sm:text-5xl lg:text-6xl">
          Explore our
          <span className="block bg-gradient-to-r from-emerald-700 to-[#287C68] bg-clip-text text-transparent">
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

   
<motion.div
  variants={stagger}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.15 }}
  className="grid gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-3"
>
  {departments.map((department, index) => (
    <motion.div
      key={department.title}
      variants={fadeUp}
      className="group relative pt-4"
      whileHover={{ y: -3 }}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold tracking-[0.2em] text-emerald-700">
          0{index + 1}
        </span>

        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800/50">
          Impact area
        </span>
      </div>

      <div className="mt-8">
        <DepartmentCard {...department} />
      </div>

      <div className="mt-8 flex items-center gap-2">
        <span className="h-1.5 w-8 rounded-full bg-emerald-700 transition-all duration-500 group-hover:w-14" />
        <span className="h-1.5 w-2 rounded-full bg-[#D99A35]" />
      </div>
    </motion.div>
  ))}
</motion.div>

  </div>
</section>

{/* SHARED PRINCIPLES */}
<section className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:py-32">
  <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">

    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-9 bg-amber-500" />
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
          What connects us
        </span>
      </div>

      <h2 className="mt-7 text-4xl font-semibold leading-[1.17] tracking-tight text-[#103F3E] sm:text-5xl">
        Different focus areas.
        <span className="mt-2 block bg-gradient-to-r from-emerald-700 to-[#287C68] bg-clip-text text-transparent">
          Shared values.
        </span>
      </h2>

      <p className="mt-8 max-w-lg text-base leading-[2] text-[#637C78]">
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

      <div className="mt-14 flex items-center gap-4">
        <div className="h-1 w-14 rounded-full bg-amber-500" />
        <div className="h-1 w-7 rounded-full bg-emerald-200" />
        <div className="h-1 w-3 rounded-full bg-emerald-200" />
      </div>
    </motion.div>

    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="divide-y divide-emerald-900/10"
    >
      {principles.map((principle, index) => {
        const Icon = principle.icon;

        return (
          <motion.div
            key={principle.title}
            variants={fadeUp}
            className="group flex gap-5 py-7 first:pt-0 last:pb-0 sm:gap-7"
          >
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E3F0E7] to-[#E3F0E7] text-emerald-800 transition-all duration-300 group-hover:-translate-y-1 group-hover:from-emerald-700 group-hover:to-[#287C68] group-hover:text-white">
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
    </motion.div>
  </div>
</section>

{/* CLOSING CTA */}
<section className="relative isolate overflow-hidden bg-[#103F3E] px-5 py-24 text-white sm:px-8 lg:py-32">
  {/* Ambient gradients */}
  <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-emerald-400/20 blur-[100px]" />
  <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-emerald-400/15 blur-[100px]" />

  <div className="relative mx-auto max-w-7xl">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      className="mx-auto max-w-4xl text-center"
    >
      <div className="mb-8 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-amber-400" />
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
          Be part of the change
        </span>
        <span className="h-px w-8 bg-amber-400" />
      </div>

      <h2 className="text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
        Your contribution can
        <span className="mt-2 block font-light italic text-[#E3F0E7]">
          make a difference.
        </span>
      </h2>

      <p className="mx-auto mt-8 max-w-2xl text-base leading-[2] text-white/70 sm:text-lg">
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
