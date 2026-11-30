
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Handshake,
  Users,
  Globe2,
  Sparkles,
  MoveUpRight,
} from 'lucide-react';

import ContactForm from '../components/ui/ContactForm.jsx';

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13 },
  },
};

export default function ContactPage() {
  const contactDetails = [
    {
      label: 'Email address',
      value: 'Not publicly listed yet',
      icon: Mail,
      description: 'Send us your enquiries and proposals.',
    },
    {
      label: 'Phone number',
      value: 'Not publicly listed yet',
      icon: Phone,
      description: 'Connect with our team directly.',
    },
    {
      label: 'Our location',
      value: 'Not publicly listed yet',
      icon: MapPin,
      description: 'Find out where our work begins.',
    },
  ];

  const reasons = [
    {
      number: '01',
      icon: Handshake,
      title: 'Build partnerships',
      description:
        'Bring your organisation, expertise and resources together with our mission to create meaningful impact.',
    },
  {
      number: '02',
      icon: Users,
      title: 'Share your skills',
      description:
        'Contribute your time, experience and creativity to initiatives that empower people and communities.',
    },
    {
      number: '03',
      icon: Globe2,
      title: 'Create lasting impact',
      description:
        'Join a growing community working towards sustainable solutions in education, environment and agriculture.',
    },
  ];

  return (
    <main id="top" className="overflow-hidden bg-white">

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-32 lg:px-12 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-5xl"
          >
            <motion.div variants={reveal} className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#287C68]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.23em] text-[#287C68]">
                Contact The Change Force
              </span>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="mt-8 max-w-5xl text-[clamp(2.65rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-[#103F3E]"
            >
              Every great change
              <br />
              begins with a{' '}
              <span className="font-serif font-normal italic text-[#287C68]">
                conversation.
              </span>
            </motion.h1>

            <motion.div
              variants={reveal}
              className="mt-9 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between"
            >
              <p className="max-w-xl text-base leading-8 text-[#637C78] sm:text-lg">
                Have a question, an idea, or a partnership in mind?
                We would love to hear from you. Let's explore how
                we can make a difference together.
              </p>

              <a
                href="#contact-form"
                className="group inline-flex w-fit shrink-0 items-center gap-3 border-b border-[#D6E2DA] pb-2 text-sm font-semibold text-[#103F3E] transition-colors hover:border-[#103F3E]"
              >
                Send us a message
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5, ease }}
            className="mt-16 h-px origin-left bg-[#D6E2DA] sm:mt-20"
          />
        </div>
      </section>

      {/* CONTACT AND FORM */}
      <section
        id="contact-form"
        className="scroll-mt-20 px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32"
      >
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

          {/* CONTACT INFORMATION */}
          <motion.aside
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
          >
            <motion.div variants={reveal}>
              <div className="flex items-center gap-2 text-[#287C68]">
                <Sparkles size={15} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                  We'd love to connect
                </span>
              </div>

              <h2 className="mt-6 max-w-sm text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#103F3E] sm:text-4xl">
                Let's make something meaningful happen.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#637C78]">
                Whether you are interested in our initiatives,
                seeking a partnership, or simply want to learn
                more about our work, our doors are open.
              </p>
            </motion.div>

            <div className="mt-12">
              {contactDetails.map(
                ({ label, value, icon: Icon, description }, index) => (
                  <motion.div
                    key={label}
                    variants={reveal}
                    className="group flex gap-5 border-t border-[#D6E2DA] py-6 last:border-b"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E3F0E7] text-[#287C68] transition-colors duration-300 group-hover:bg-[#103F3E] group-hover:text-white">
                      <Icon size={19} strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#637C78]">
                        {label}
                      </p>
                      <p className="mt-1.5 break-words text-sm font-semibold text-[#103F3E]">
                        {value}
                      </p>
                      <p className="mt-1 text-xs leading-6 text-[#637C78]">
                        {description}
                      </p>
                    </div>

                    <span className="ml-auto hidden text-xs text-[#637C78] sm:block">
                      0{index + 1}
                    </span>
                  </motion.div>
                )
              )}
            </div>

            <motion.div
              variants={reveal}
              className="mt-9 flex items-start gap-4"
            >
              <div className="mt-1 h-8 w-1 shrink-0 rounded-full bg-[#D99A35]" />
              <div>
                <p className="text-sm font-semibold text-[#103F3E]">
                  The Change Force
                </p>
                <p className="mt-2 max-w-xs text-xs leading-6 text-[#637C78]">
                  Empowering people. Inspiring innovation.
                  Creating lasting change.
                </p>
              </div>
            </motion.div>
          </motion.aside>

          {/* CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.8, ease }}
            className="min-w-0"
          >
            <div className="mb-9">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#287C68]">
                Your message matters
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-[#103F3E] sm:text-4xl">
                Start a conversation.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-7 text-[#637C78]">
                Tell us a little about yourself and what you have
                in mind. Our team would be glad to hear from you.
              </p>
            </div>

            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* WHY CONNECT */}
      <section className="bg-[#F7FAF7] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#287C68]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#287C68]">
                  Ways to get involved
                </p>
              </div>

              <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-[#103F3E] sm:text-5xl">
                Different strengths.
                <br />
                <span className="font-serif font-normal italic text-[#287C68]">
                  One shared purpose.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#637C78]">
              We welcome individuals and organisations who share
              our commitment to empowering people and building
              sustainable communities.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid gap-x-12 md:grid-cols-3"
          >
            {reasons.map(({ number, icon: Icon, title, description }) => (
              <motion.article
                key={number}
                variants={reveal}
                className="group border-t border-[#D6E2DA] py-8 transition-colors duration-300 hover:border-[#287C68] lg:py-10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.15em] text-[#637C78]">
                    {number}
                  </span>

                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className="text-[#287C68] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <h3 className="mt-10 text-xl font-semibold tracking-tight text-[#103F3E]">
                  {title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[#637C78]">
                  {description}
                </p>

                <div className="mt-8 h-px w-10 bg-[#E3F0E7] transition-all duration-500 group-hover:w-20 group-hover:bg-[#287C68]" />
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, ease }}
          className="relative mx-auto max-w-7xl overflow-hidden bg-[#103F3E] px-8 py-16 sm:px-14 sm:py-20 lg:px-20"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/[0.09]" />
          <div className="pointer-events-none absolute -right-4 -top-16 h-48 w-48 rounded-full border border-white/[0.08]" />

          <div className="relative z-10 flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <MessageCircle size={17} className="text-[#D99A35]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D99A35]">
                  The conversation starts here
                </span>
              </div>

              <h2 className="mt-7 text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
                Have an idea?
                <br />
                Let's turn it into{' '}
                <span className="font-serif font-normal italic text-[#D99A35]">
                  impact.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-7 text-white/65">
                Every meaningful initiative begins somewhere.
                Reach out, share your thoughts and let's explore
                what we can accomplish together.
              </p>
            </div>

            <a
              href="#contact-form"
              className="group inline-flex w-fit shrink-0 items-center gap-5 border-b border-[#D99A35]/50 pb-4 text-sm font-semibold text-white transition-colors hover:border-[#D99A35]"
            >
              Start a conversation
              <MoveUpRight
                size={19}
                className="text-[#D99A35] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
