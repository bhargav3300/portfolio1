"use client";

import { FormEvent, useState } from "react";

type ContactFormProps = {
  email: string;
};

export function ContactForm({ email }: ContactFormProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a recruiter"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_rgba(2,6,23,0.2)]"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-[var(--muted)]">
          Name
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[var(--foreground)] outline-none transition-colors focus:border-[var(--accent)]"
            placeholder="Your name"
          />
        </label>

        <label className="space-y-2 text-sm text-[var(--muted)]">
          Email
          <input
            required
            type="email"
            value={senderEmail}
            onChange={(event) => setSenderEmail(event.target.value)}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[var(--foreground)] outline-none transition-colors focus:border-[var(--accent)]"
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label className="space-y-2 text-sm text-[var(--muted)]">
        Message
        <textarea
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={6}
          className="w-full rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[var(--foreground)] outline-none transition-colors focus:border-[var(--accent)]"
          placeholder="Tell me about the role, project, or challenge you are hiring for."
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-sm text-sm leading-6 text-[var(--muted)]">
          This form opens your default mail client with a pre-filled message, so it works without a backend service.
        </p>

        <button
          type="submit"
          className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition-transform duration-300 hover:scale-[1.02]"
        >
          Send message
        </button>
      </div>
    </form>
  );
}
