import { useState, type FormEvent } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {[['Full name', 'text'], ['Email address', 'email'], ['Phone number', 'tel']].map(([label, type]) => (
          <label key={label} className="text-sm font-semibold text-[#172554]">
            {label}
            <input
              required={label !== 'Phone number'}
              type={type}
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 font-normal"
              placeholder={label}
            />
          </label>
        ))}
      </div>
      <label className="block text-sm font-semibold text-[#172554]">
        Message
        <textarea
          required
          rows={4}
          className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 font-normal"
          placeholder="How can we help?"
        />
      </label>
      <button className="btn-primary">Submit enquiry</button>
      {sent && (
        <p className="text-sm text-green-700">
          Demo submitted locally. Connect a backend/form service to receive enquiries.
        </p>
      )}
      <p className="text-xs text-slate-500">This demo form does not send or store information.</p>
    </form>
  );
}