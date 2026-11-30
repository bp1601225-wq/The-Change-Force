
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import logo  from "../../assets/image.png"


export default function PageHeader({ eyebrow, title, description, accent }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative isolate flex  items-center overflow-hidden bg-[#123F35] px-5  text-white sm:px-8 sm:py-24 lg:min-h-[560px]"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <img
          src={logo}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Green overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#103F34]/95 via-[#145343]/85 to-[#145343]/35" />

      <div className="mx-auto w-full max-w-7xl">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200"
          >
            <Sparkles size={16} />
            {eyebrow}
          </motion.p>
        )}

        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-3xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {title}

            {accent && (
              <span className="mt-2 block font-light italic text-emerald-200">
                {accent}
              </span>
            )}
          </motion.h1>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base"
            >
              {description}
            </motion.p>
          )}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-12 h-px w-32 origin-left bg-emerald-300"
        />
      </div>
    </motion.section>
  );
}
