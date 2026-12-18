
import { useForm } from 'react-hook-form';
import { sendEmail } from '../../utils/sendEmail.js';

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await sendEmail(data);
      alert('Your message has been sent successfully.');
      reset();
    } catch (error) {
      alert('Unable to send your message. Please try again.');
    }
  };

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#D6E2DA] bg-white px-4 py-3 text-[#103F3E] placeholder:text-[#8FA19A] focus:border-[#287C68] focus:outline-none focus:ring-4 focus:ring-[#287C68]/10';

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-5 md:grid-cols-2">

        <label className="block text-sm font-medium text-slate-700">
          Full name
          <input
            {...register('fullName', {
              required: 'Please enter your name.',
            })}
            className={inputClass}
            placeholder="Your name"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Email address
          <input
            type="email"
            {...register('email', {
              required: 'Please enter your email.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address.',
              },
            })}
            className={inputClass}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">
              {errors.email.message}
            </p>
          )}
        </label>

        <label className="block text-sm font-medium text-slate-700 md:col-span-2">
          Phone number
          <input
            {...register('phone')}
            className={inputClass}
            placeholder="Optional"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700 md:col-span-2">
          Message
          <textarea
            rows="5"
            {...register('message', {
              required: 'Please enter your message.',
            })}
            className={inputClass}
            placeholder="How can The Change Force support you?"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">
              {errors.message.message}
            </p>
          )}
        </label>

      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#287C68] px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-[#103F3E] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? 'Sending...' : 'Send message'}
      </button>

    </form>
  );
}
