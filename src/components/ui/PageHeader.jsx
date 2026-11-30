
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function PageHeader({ eyebrow, title, description, accent }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="page-hero relative isolate overflow-hidden bg-[#F7FAF7] px-5 py-16 text-[#103F3E] sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#E3F0E7]/80 blur-3xl" />
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <div>
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.45 }}
              className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#287C68]"
            >
              <Sparkles size={15} aria-hidden="true" />
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.6 }}
            className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[4.25rem]"
          >
            {title}

            {accent && (
              <span className="mt-2 block font-normal italic text-[#287C68]">
                {accent}
              </span>
            )}
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.42, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 h-px w-20 origin-left bg-[#D99A35]"
          />
        </div>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.55 }}
            className="max-w-xl border-l border-[#287C68]/30 pl-5 text-base leading-8 text-[#637C78] lg:justify-self-end"
          >
            {description}
          </motion.p>
        )}
      </div>
    </motion.section>
  );
}
