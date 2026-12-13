"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const SUPPORT_EMAIL = "syab@menteeai.org";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [mailtoHref, setMailtoHref] = useState(`mailto:${SUPPORT_EMAIL}`);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(
      `Website contact: ${name}${company ? ` (${company})` : ""}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Company: ${company}` : null,
        "",
        message,
      ]
        .filter((line) => line !== null)
        .join("\n"),
    );

    const href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
    setMailtoHref(href);
    window.location.href = href;
    setSent(true);
  }

  return (
    <Reveal>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="rounded-2xl border border-neutral-100 p-6 sm:p-8"
      >
        {sent ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900 text-white">
              ✓
            </div>
            <h3 className="mt-4 text-lg font-medium text-neutral-900">
              Your email app should be open.
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              The message is ready to send to {SUPPORT_EMAIL}. If nothing
              opened, use the direct link below.
            </p>
            <a
              href={mailtoHref}
              className="mt-4 inline-block rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white"
            >
              Open the email draft
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Name"
                name="name"
                placeholder="Jane Doe"
                autoComplete="name"
                required
              />
              <Field
                label="Work email"
                name="email"
                type="email"
                placeholder="jane@company.com"
                autoComplete="email"
                required
              />
            </div>
            <Field
              label="Company"
              name="company"
              placeholder="Company name"
              autoComplete="organization"
            />
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-neutral-800"
              >
                How can we help?
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                minLength={10}
                placeholder="Tell us about your goals or workflows."
                className="mt-2 w-full resize-none rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900/10"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02] sm:w-auto"
            >
              Compose message
            </button>
            <p className="text-xs text-neutral-500">
              This opens your email app with the message filled in; nothing is
              submitted to a server from this page.
            </p>
          </form>
        )}
      </motion.div>
    </Reveal>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-neutral-800"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900/10"
      />
    </div>
  );
}
