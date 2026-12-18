
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  HandHeart,
  MoveUpRight,
  Sparkles,
} from 'lucide-react';

import { sendEmail } from '../../utils/sendEmail.js';
import { reveal as sharedReveal } from '../../utils/utils.js';

const roleOptions = [
  'Partner With Us (Organization / School)',
  'Volunteer With Us (Individual)',
  'Support Our Initiatives (Expertise / Resources)',
];

const ease = [0.22, 1, 0.36, 1];

const fieldClasses = `
  w-full rounded-xl border border-[#D6E2DA] bg-[#F7FAF7]
  px-4 py-4 text-sm text-[#103F3E] outline-none
  placeholder:text-[#637C78]
  transition-all duration-300
  hover:border-[#E3F0E7]
  focus:border-[#287C68] focus:bg-white
  focus:ring-4 focus:ring-[#287C68]/[0.07]
`;

const labelClasses =
  'mb-2.5 block text-xs font-medium text-[#637C78]';

export default function JoinForm() {
  const [status, setStatus] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      organization: '',
      areaOfInterest: roleOptions[0],
      message: '',
    },
  });

  const onSubmit = async (data) => {
    setStatus('');

    try {
      await sendEmail({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        message: `
Involvement: ${data.areaOfInterest}
Organization: ${data.organization || 'Not provided'}
Phone: ${data.phone || 'Not provided'}

Message:
${data.message}
        `,
      });

      setStatus(
        'Thank you for reaching out. Your interest has been submitted successfully.'
      );

      reset();
    } catch {
      setStatus('Unable to submit your interest. Please try again.');
    }
  };

  return (
    <motion.div
      {...sharedReveal()}
      className="grid overflow-hidden rounded-[22px] bg-white lg:grid-cols-[0.78fr_1.22fr]"
    >
      {/* INTRO PANEL */}
      <motion.aside
        {...sharedReveal()}
        className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#103F3E] p-8 text-white sm:p-10 lg:p-12"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/[0.08]" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-2">
            <Sparkles size={13} className="text-[#D99A35]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-white/80">
              Be part of the change
            </span>
          </div>

          <h3 className="mt-12 max-w-sm text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-[46px]">
            Your next step could{' '}
            <span className="font-serif font-normal italic text-[#D99A35]">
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
            className="mt-9 h-[3px] rounded-full bg-[#D99A35]"
          />
        </div>

        <div className="relative z-10 mt-14">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#D99A35]">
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
        {...sharedReveal()}
        onSubmit={handleSubmit(onSubmit)}
        className="p-7 sm:p-10 lg:p-12 xl:p-14"
      >
        <div className="mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#287C68]">
            Let's get acquainted
          </p>

          <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#103F3E]">
            Start a conversation.
          </h3>

          <p className="mt-2 text-sm text-[#637C78]">
            A few details will help us get to know you.
          </p>
        </div>

        <div className="space-y-7">
          {/* PERSONAL DETAILS */}
          <motion.div {...sharedReveal()}>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#637C78]">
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
                  placeholder="Your full name"
                  autoComplete="name"
                  className={fieldClasses}
                  {...register('fullName', {
                    required: 'Please enter your full name.',
                  })}
                />

                {errors.fullName && (
                  <p className="mt-2 text-xs text-red-600">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className={labelClasses}>
                  Email address <span className="text-[#287C68]">*</span>
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={fieldClasses}
                  {...register('email', {
                    required: 'Please enter your email address.',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Please enter a valid email address.',
                    },
                  })}
                />

                {errors.email && (
                  <p className="mt-2 text-xs text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className={labelClasses}>
                  Phone number
                </label>

                <input
                  id="phone"
                  type="tel"
                  placeholder="+233 ..."
                  autoComplete="tel"
                  className={fieldClasses}
                  {...register('phone')}
                />
              </div>

              <div>
                <label htmlFor="organization" className={labelClasses}>
                  Organization
                </label>

                <input
                  id="organization"
                  type="text"
                  placeholder="Organization or school"
                  autoComplete="organization"
                  className={fieldClasses}
                  {...register('organization')}
                />
              </div>
            </div>
          </motion.div>

          {/* INVOLVEMENT */}
          <motion.div {...sharedReveal()}>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#637C78]">
              02 / Your involvement
            </p>

            <label htmlFor="areaOfInterest" className={labelClasses}>
              How would you like to get involved?
            </label>

            <select
              id="areaOfInterest"
              className={`${fieldClasses} cursor-pointer appearance-none`}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23637C78' stroke-width='1.8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 15px center',
                backgroundSize: '18px',
              }}
              {...register('areaOfInterest')}
            >
              {roleOptions.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </motion.div>

          {/* MESSAGE */}
          <motion.div {...sharedReveal()}>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#637C78]">
              03 / Your message
            </p>

            <label htmlFor="message" className={labelClasses}>
              Tell us how you would like to contribute{' '}
              <span className="text-[#287C68]">*</span>
            </label>

            <textarea
              id="message"
              rows={4}
              placeholder="Share your ideas, experience or what inspires you to work with us..."
              className={`${fieldClasses} min-h-[130px] resize-y leading-7`}
              {...register('message', {
                required: 'Please enter your message.',
              })}
            />

            {errors.message && (
              <p className="mt-2 text-xs text-red-600">
                {errors.message.message}
              </p>
            )}
          </motion.div>
        </div>

        {/* FEEDBACK */}
        {status && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
              status.startsWith('Thank')
                ? 'border-emerald-100 bg-emerald-50 text-emerald-800'
                : 'border-red-100 bg-red-50 text-red-700'
            }`}
            role="status"
          >
            {status.startsWith('Thank') && (
              <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
            )}
            <p>{status}</p>
          </motion.div>
        )}

        {/* SUBMIT */}
        <motion.div
          {...sharedReveal()}
          className="mt-8 flex flex-col justify-between gap-5 border-t border-[#F7FAF7] pt-7 sm:flex-row sm:items-center"
        >
          <p className="max-w-[260px] text-xs leading-6 text-[#637C78]">
            Your details are kept private and will only be used to respond
            to your enquiry.
          </p>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={!isSubmitting ? { y: -3 } : {}}
            whileTap={!isSubmitting ? { scale: 0.98 } : {}}
            className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-xl bg-[#103F3E] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#287C68] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Sending...' : 'Submit your interest'}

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
