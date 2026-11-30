
import { motion } from "framer-motion";
import {
ArrowRight,
GraduationCap,
Recycle,
Sprout,
Sparkles,
} from "lucide-react";

export default function HeroSection({ onOpenPartner }) {
const impacts = [
{
icon: GraduationCap,
title: "Education & Technology",
description:
"Helping young people discover their talents, learn new skills and explore opportunities in science and technology.",
color: "text-emerald-300",
background: "bg-emerald-400/10",
},
{
icon: Recycle,
title: "Protecting Our Environment",
description:
"Encouraging communities to reduce waste, recycle and take better care of the environment.",
color: "text-emerald-300",
background: "bg-emerald-400/10",
},
{
icon: Sprout,
title: "Agriculture & Farming",
description:
"Promoting better farming practices and helping farmers build stronger, more sustainable livelihoods.",
color: "text-amber-300",
background: "bg-amber-400/10",
},
];

return (
<section className="relative isolate overflow-hidden bg-[#103F3E] text-white">
{/* Background */}
<div className="absolute inset-0 -z-10">
<motion.div
animate={{
scale: [1, 1.2, 1],
opacity: [0.12, 0.22, 0.12],
}}
transition={{
duration: 12,
repeat: Infinity,
ease: "easeInOut",
}}
className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-500 blur-[130px]"
/>

<motion.div
animate={{
scale: [1, 1.3, 1],
opacity: [0.08, 0.18, 0.08],
}}
transition={{
duration: 14,
repeat: Infinity,
ease: "easeInOut",
}}
className="absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full bg-emerald-400 blur-[140px]"
/>

<div className="absolute inset-0 bg-[radial-gradient(#ffffff0b_1px,transparent_1px)] [background-size:32px_32px] opacity-30" />

<div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#103F3E]/80" />
</div>

<div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
<div className="grid min-h-[690px] items-center gap-14 py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">

{/* Left Content */}
<motion.div
initial={{ opacity: 0, y: 25 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
className="relative z-10 lg:col-span-7"
>
<div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-4 py-2">
  <Sparkles className="h-3.5 w-3.5 text-emerald-300" />

  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-200">
    The Change Force · NGO
  </span>
</div>

<h1 className="text-4xl font-bold leading-tight sm:text-6xl">
Creating Opportunities.
<span className="block text-emerald-300">
Making a Difference.
</span>
</h1>

<p className="mt-8 max-w-xl text-base leading-8 text-slate-300/80 sm:text-lg">
  At The Change Force (TCF), we believe everyone deserves
  the opportunity to grow, learn and make a difference.
  We work with communities to support education, protect
  the environment and promote better ways of farming.
  Together, we're working towards a better future for all.
</p>

{/* Buttons */}
<div className="mt-10 flex flex-wrap items-center gap-4">
  <motion.button
    whileHover={{ y: -3 }}
    whileTap={{ scale: 0.97 }}
    onClick={() => onOpenPartner?.()}
    className="group inline-flex items-center gap-3 rounded-xl bg-emerald-300 px-7 py-4 text-sm font-bold text-[#103F3E] transition-colors hover:bg-emerald-200"
  >
    Get Involved Today

    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </motion.button>

  <motion.a
    whileHover={{ y: -3 }}
    whileTap={{ scale: 0.97 }}
    href="#wings"
    className="group inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-4 text-sm font-semibold text-white/90 transition-all hover:border-emerald-300/50 hover:bg-white/[0.05]"
  >
    Explore What We Do

    <ArrowRight className="h-4 w-4 text-emerald-300 transition-transform group-hover:translate-x-1" />
  </motion.a>
</div>

{/* Supporting Message */}
<div className="mt-16 flex items-center gap-4 border-t border-white/10 pt-7">
  <div className="flex -space-x-2">
    <div className="h-8 w-8 rounded-full border-2 border-[#103F3E] bg-emerald-400" />
    <div className="h-8 w-8 rounded-full border-2 border-[#103F3E] bg-emerald-300" />
    <div className="h-8 w-8 rounded-full border-2 border-[#103F3E] bg-amber-300" />
  </div>

  <p className="text-xs leading-5 text-slate-400">
    Working together to create
    <span className="font-semibold text-white">
      {" "}a better future for everyone.
    </span>
  </p>
</div>
</motion.div>

{/* Right Content */}
<motion.div
initial={{ opacity: 0, x: 35 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.9, delay: 0.2 }}
className="relative lg:col-span-5"
>
{/* Decorative Circles */}
<div className="absolute -right-10 -top-12 h-64 w-64 rounded-full border border-emerald-300/[0.08]" />

<div className="absolute -right-2 -top-4 h-48 w-48 rounded-full border border-emerald-300/[0.08]" />

<div className="relative rounded-[28px] border border-white/[0.10] bg-white/[0.035] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-7">

  <div className="mb-7 flex items-center justify-between">
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-300">
        Our Work
      </p>

      <h2 className="mt-2 text-xl font-semibold tracking-tight">
        What We Do
      </h2>
    </div>

    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-300/10">
      <Sparkles className="h-4 w-4 text-emerald-300" />
    </div>
  </div>

  <div className="space-y-3">
    {impacts.map((item, index) => {
      const Icon = item.icon;

      return (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + index * 0.15 }}
          className="group flex items-start gap-4 rounded-2xl  p-4 transition-all duration-300 hover:border-emerald-300/25 hover:bg-white/[0.07]"
        >
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.background}`}
          >
            <Icon className={`h-5 w-5 ${item.color}`} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-white transition-colors group-hover:text-emerald-200">
              {item.title}
            </h3>

            <p className="mt-1.5 text-xs leading-6 text-slate-400">
              {item.description}
            </p>
          </div>

          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-600 transition-all group-hover:translate-x-1 group-hover:text-emerald-300" />
        </motion.div>
      );
    })}
  </div>

  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
      Our Purpose
    </span>

    <span className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
      Making a Difference Together
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
    </span>
  </div>
</div>
</motion.div>

</div>
</div>
</section>
);
}
