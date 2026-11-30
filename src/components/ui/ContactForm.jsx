import { useState } from 'react';

const initialState = {
  fullName: '',
  email: '',
  phone: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError('');
    setStatus('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email, and message before submitting.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setStatus('Your message has been captured. Connect the form to your preferred email or CRM integration to send it to The Change Force.');
    setForm(initialState);
    setError('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Full name
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-[#DEE7E1] bg-[#FBFCFB] px-4 py-3 text-[#17372A] transition duration-200 placeholder:text-[#98A49D] focus:border-[#075F43] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#075F43]/10"
            placeholder="Your name"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Email address
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-[#DEE7E1] bg-[#FBFCFB] px-4 py-3 text-[#17372A] transition duration-200 placeholder:text-[#98A49D] focus:border-[#075F43] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#075F43]/10"
            placeholder="you@example.com"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700 md:col-span-2">
          Phone number
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-[#DEE7E1] bg-[#FBFCFB] px-4 py-3 text-[#17372A] transition duration-200 placeholder:text-[#98A49D] focus:border-[#075F43] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#075F43]/10"
            placeholder="Optional"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700 md:col-span-2">
          Message
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            className="mt-2 w-full rounded-xl border border-[#DEE7E1] bg-[#FBFCFB] px-4 py-3 text-[#17372A] transition duration-200 placeholder:text-[#98A49D] focus:border-[#075F43] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#075F43]/10"
            placeholder="How can The Change Force support you?"
          />
        </label>
      </div>

      {error ? <p className="mt-4 text-sm font-medium text-red-600">{error}</p> : null}
      {status ? <p className="mt-4 rounded-xl border border-[#D8E5DC] bg-[#F3F8F4] px-4 py-3 text-sm text-[#075F43]">{status}</p> : null}

      <button
        type="submit"
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#075F43] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(7,95,67,0.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#064333] focus:outline-none focus:ring-4 focus:ring-[#075F43]/15"
      >
        Send message
      </button>
    </form>
  );
}
