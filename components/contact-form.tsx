"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { profile } from "@/lib/data";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full rounded-xl border border-slate-300/70 bg-white/60 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:placeholder:text-slate-500";

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="text"
          required
          placeholder="Your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={field}
          aria-label="Your name"
        />
        <input
          type="email"
          required
          placeholder="Your email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={field}
          aria-label="Your email"
        />
      </div>
      <textarea
        required
        rows={5}
        placeholder="Tell me about the role, project or idea…"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className={field}
        aria-label="Your message"
      />
      <button type="submit" className="btn btn-primary justify-center">
        Send message
      </button>
      {sent && (
        <p className="txt-dim text-xs">
          Your email app should have opened with the message ready — if not, write to{" "}
          <a className="text-cyan-600 hover:underline dark:text-cyan-400" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>{" "}
          or{" "}
          <a className="text-cyan-600 hover:underline dark:text-cyan-400" href={profile.whatsapp}>
            message me on WhatsApp
          </a>
          .
        </p>
      )}
    </form>
  );
}
