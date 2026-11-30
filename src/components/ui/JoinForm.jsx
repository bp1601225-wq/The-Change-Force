
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  HandHeart,
  MoveUpRight,
  Sparkles,
} from 'lucide-react';
import { createPartnerInterest } from '../../services/submissions.js';

const roleOptions = [
  'Partner With Us (Organization / School)',
  'Volunteer With Us (Individual)',
  'Support Our Initiatives (Expertise / Resources)',
];

const initialState = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
  areaOfInterest: roleOptions[0],
  message: '',
};

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const fieldClasses = `
  w-full rounded-xl border border-[#E5EBE5] bg-[#F8FAF8]
  px-4 py-4 text-sm text-[#193F35] outline-none
  placeholder:text-[#A1ADA3]
  transition-all duration-300
  hover:border-[#A8BEAA]
  focus:border-[#47795C] focus:bg-white
  focus:ring-4 focus:ring-[#47795C]/[0.07]
`;

const labelClasses =
  'mb-2.5 block text-xs font-medium text-[#536A5C]';

export default function JoinForm() {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setError('');
    setStatus('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      setError('Please complete your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await createPartnerInterest({
        fullName: form.fullName,
        email: form.email,
        role: form.areaOfInterest,
        message: `Phone: ${form.phone || 'Not provided'}\nOrganization: ${form.organization || 'Not provided'}\n${form.message}`,
      });

      setStatus(
        'Thank you for reaching out. Your interest has been submitted successfully.'
      );

      setForm(initialState);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.12 }}
      className="grid overflow-hidden rounded-[22px] bg-white lg:grid-cols-[0.78fr_1.22fr]"
    >
      {/* INTRO PANEL */}
      <motion.aside
        variants={reveal}
        className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#123F36] p-8 text-white sm:p-10 lg:p-12"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/[0.08]" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-2">
            <Sparkles size={13} className="text-[#D9EAA9]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-white/80">
              Be part of the change
            </span>
          </div>

          <h3 className="mt-12 max-w-sm text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-[46px]">
            Your next step could{' '}
            <span className="font-serif font-normal italic text-[#D9EAA9]">
              change lives.
            </span>
          </h3>

          <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
            Great things happen when people come together around a shared
            purpose. Tell us how you would like to be part of the journey.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: false }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="mt-9 h-[3px] rounded-full bg-[#D9EAA9]"
          />
        </div>

        <div className="relative z-10 mt-14">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#D9EAA9]">
              <HandHeart size={21} strokeWidth={1.6} />
            </div>

            <div>
              <p className="text-sm font-semibold text-white">
                Purpose in action
              </p>
              <p className="mt-1 text-xs text-white/50">
                Together, we create lasting impact.
              </p>
            </div>
          </div>

          <p className="mt-12 text-[10px] font-medium uppercase tracking-[0.2em] text-white/35">
            THE CHANGE FORCE
          </p>
        </div>
      </motion.aside>

      {/* FORM */}
      <motion.form
        variants={reveal}
        onSubmit={handleSubmit}
        className="p-7 sm:p-10 lg:p-12 xl:p-14"
      >
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#729078]">
              Let's get acquainted
            </p>

            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#173E36]">
              Start a conversation.
            </h3>

            <p className="mt-2 text-sm text-[#849188]">
              A few details will help us get to know you.
            </p>
          </div>

      
        </div>

        <div className="space-y-7">
          {/* PERSONAL DETAILS */}
          <motion.div variants={reveal}>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#829487]">
              01 / Personal details
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className={labelClasses}>
                  Full name <span className="text-[#287C68]">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  className={fieldClasses}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClasses}>
                  Email address <span className="text-[#287C68]">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className={fieldClasses}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClasses}>
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+233 ..."
                  autoComplete="tel"
                  className={fieldClasses}
                />
              </div>

              <div>
                <label htmlFor="organization" className={labelClasses}>
                  Organization
                </label>
                <input
                  id="organization"
                  type="text"
                  name="organization"
                  value={form.organization}
                  onChange={handleChange}
                  placeholder="Organization or school"
                  autoComplete="organization"
                  className={fieldClasses}
                />
              </div>
            </div>
          </motion.div>

          {/* INVOLVEMENT */}
          <motion.div variants={reveal}>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#829487]">
              02 / Your involvement
            </p>

            <label htmlFor="areaOfInterest" className={labelClasses}>
              How would you like to get involved?
            </label>

            <select
              id="areaOfInterest"
              name="areaOfInterest"
              value={form.areaOfInterest}
              onChange={handleChange}
              className={`${fieldClasses} cursor-pointer appearance-none`}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23637C78' stroke-width='1.8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 15px center',
                backgroundSize: '18px',
              }}
            >
              {roleOptions.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </motion.div>

          {/* MESSAGE */}
          <motion.div variants={reveal}>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#829487]">
              03 / Your message
            </p>

            <label htmlFor="message" className={labelClasses}>
              Tell us how you would like to contribute{' '}
              <span className="text-[#287C68]">*</span>
            </label>

            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Share your ideas, experience or what inspires you to work with us..."
              rows={4}
              required
              className={`${fieldClasses} min-h-[130px] resize-y leading-7`}
            />
          </motion.div>
        </div>

        {/* FEEDBACK */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
            role="alert"
          >
            <span className="font-semibold">!</span>
            <p>{error}</p>
          </motion.div>
        )}

        {status && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm leading-6 text-emerald-800"
            role="status"
          >
            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
            <p>{status}</p>
          </motion.div>
        )}

        {/* SUBMIT */}
        <motion.div
          variants={reveal}
          className="mt-8 flex flex-col justify-between gap-5 border-t border-[#EDF1ED] pt-7 sm:flex-row sm:items-center"
        >
          <p className="max-w-[260px] text-xs leading-6 text-[#99A59B]">
            Your details are kept private and will only be used to respond
            to your enquiry.
          </p>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={!isSubmitting ? { y: -3 } : {}}
            whileTap={!isSubmitting ? { scale: 0.98 } : {}}
            className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-xl bg-[#174B3C] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#28664F] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Submitting...' : 'Submit your interest'}
            {!isSubmitting && <MoveUpRight size={17} />}
            {isSubmitting && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            )}
          </motion.button>
        </motion.div>
      </motion.form>
    </motion.div>
  );
}
