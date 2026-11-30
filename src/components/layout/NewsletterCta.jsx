
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function NewsletterCta() {
  return (
    <motion.section
      aria-labelledby="newsletter-title"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#103F3E] via-[#287C68] to-[#287C68] px-6 py-16 sm:px-10 lg:px-16 lg:py-20"
    >
      <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-[#E3F0E7]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-16 -z-10 h-80 w-80 rounded-full bg-[#103F3E]/30 blur-3xl" />
      <div className="pointer-events-none absolute right-[30%] top-0 -z-10 h-full w-px bg-white/[0.06]" />

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#E3F0E7]">
            <span className="h-[2px] w-8 bg-[#D99A35]" />
            Stay connected
          </p>

          <h2
            id="newsletter-title"
            className="text-3xl font-semibold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Good things grow when{' '}
            <span className="text-[#E3F0E7]">we stay in touch.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            Get occasional updates about our work, inspiring stories, and
            opportunities to make a difference.
          </p>
        </div>

        <a
          href="mailto:hello@thechangeforce.org?subject=Newsletter%20updates"
          className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#103F3E] transition-all duration-300 hover:gap-5 hover:bg-[#E3F0E7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A35]"
        >
          Join our newsletter
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E3F0E7] transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight size={17} />
          </span>
        </a>
      </div>
    </motion.section>
  );
}
