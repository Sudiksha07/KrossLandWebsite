"use client";

import { Send } from "lucide-react";
import { type FormEvent, type ReactNode, useState } from "react";
import {
  cargoTypeOptions,
  containerTypeOptions,
  serviceRequiredOptions,
  whatsappUrl,
} from "./contact-data";

const inputClassName =
  "w-full rounded-lg border border-border-card bg-white px-4 py-3 text-sm text-krossland-navy placeholder:text-text-secondary outline-none transition-colors focus:border-krossland-blue focus:ring-2 focus:ring-krossland-blue/15";

const labelClassName =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-krossland-navy/70";

const sectionClassName =
  "mt-8 border-t border-border-card pt-8 first:mt-0 first:border-t-0 first:pt-0";

function FormSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={sectionClassName}>
      <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-krossland-navy">
        {title}
      </h3>
      {children}
    </div>
  );
}

function SelectField({
  id,
  name,
  label,
  options,
  placeholder,
  required = true,
}: {
  id: string;
  name: string;
  label: string;
  options: string[];
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        className={`${inputClassName} appearance-none`}
      >
        <option value="" disabled className="text-text-secondary">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="text-krossland-navy">
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ContactForm({ embedded = false }: { embedded?: boolean }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-2xl border border-border-card bg-white px-6 py-12 text-center shadow-card">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-krossland-orange/15 text-krossland-orange">
          <Send className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl font-bold text-krossland-navy">Quote Request Received!</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
          Thank you for your inquiry. Our team will send your quote shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      id="quote-form"
      onSubmit={handleSubmit}
      className={
        embedded
          ? "p-0"
          : "rounded-2xl border border-border-card bg-white p-5 shadow-card sm:p-7 lg:p-8"
      }
    >
      <FormSection title="Your Details">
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

          <div className="sm:col-span-2">
            <label htmlFor="contact-phone" className={labelClassName}>
              Phone
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              placeholder="+91 XXXXX XXXXX"
              className={inputClassName}
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Service Required">
        <SelectField
          id="contact-service"
          name="service"
          label="Service Required"
          options={serviceRequiredOptions}
          placeholder="Select a service"
        />
      </FormSection>

      <FormSection title="Shipment Details">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-origin" className={labelClassName}>
              Origin (From)
            </label>
            <input
              id="contact-origin"
              name="origin"
              type="text"
              required
              placeholder="Country / City / Port"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="contact-destination" className={labelClassName}>
              Destination (To)
            </label>
            <input
              id="contact-destination"
              name="destination"
              type="text"
              required
              placeholder="Country / City / Port"
              className={inputClassName}
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Cargo Information">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            id="contact-cargo-type"
            name="cargoType"
            label="Cargo Type"
            options={cargoTypeOptions}
            placeholder="Select cargo type"
          />

          <SelectField
            id="contact-container-type"
            name="containerType"
            label="Container / Shipment Type"
            options={containerTypeOptions}
            placeholder="Select shipment type"
          />

          <div className="sm:col-span-2">
            <label htmlFor="contact-weight" className={labelClassName}>
              Estimated Cargo Weight
            </label>
            <input
              id="contact-weight"
              name="weight"
              type="text"
              required
              placeholder="e.g. 5,000 kg or 2 TEU"
              className={inputClassName}
            />
          </div>
        </div>
      </FormSection>

      <div className="mt-8">
        <label htmlFor="contact-message" className={labelClassName}>
          Additional Notes
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Any special handling, dimensions, or delivery requirements..."
          className={`${inputClassName} resize-none`}
        />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-krossland-orange px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-hover sm:w-auto"
        >
          Get My Quote
          <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-3 text-sm font-semibold text-[#128C7E] transition-colors hover:bg-[#25D366]/15 sm:w-auto"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Chat on WhatsApp
        </a>
      </div>
    </form>
  );
}
