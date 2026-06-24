"use client";

import { Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { serviceOptions } from "./contact-data";

const inputClassName =
  "w-full rounded-lg border border-border-card bg-white px-4 py-3 text-sm text-krossland-navy placeholder:text-text-secondary outline-none transition-colors focus:border-krossland-blue focus:ring-2 focus:ring-krossland-blue/15";

const labelClassName =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-krossland-navy/70";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-2xl border border-border-card bg-white px-6 py-12 text-center shadow-[0_20px_50px_rgba(10,27,77,0.18)]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-krossland-orange/15 text-krossland-orange">
          <Send className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl font-bold text-krossland-navy">Message Sent!</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
          Thank you for reaching out. Our team will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border-card bg-white p-5 shadow-[0_20px_50px_rgba(10,27,77,0.18)] sm:p-7"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClassName}>
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClassName}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClassName}>
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="contact-service" className={labelClassName}>
            Service
          </label>
          <select
            id="contact-service"
            name="service"
            required
            defaultValue=""
            className={`${inputClassName} appearance-none`}
          >
            <option value="" disabled className="text-text-secondary">
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option} className="text-krossland-navy">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className={labelClassName}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          placeholder="Tell us about your shipment requirements..."
          className={`${inputClassName} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-krossland-orange px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-hover sm:w-auto"
      >
        Send Message
        <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      </button>
    </form>
  );
}
