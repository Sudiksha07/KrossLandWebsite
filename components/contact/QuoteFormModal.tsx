"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ContactForm from "./ContactForm";
import { contactResponseTime } from "./contact-data";

type QuoteFormModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function QuoteFormModal({ open, onClose }: QuoteFormModalProps) {
  const [mounted, setMounted] = useState(false);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    setFormKey((prev) => prev + 1);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <>
      <div
        className="fixed inset-0 z-[200] bg-krossland-navy/50 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        className="fixed inset-x-0 bottom-0 z-[210] flex max-h-[92vh] flex-col rounded-t-2xl border border-border-card bg-bg-primary shadow-[0_-12px_40px_rgba(10,27,77,0.18)] sm:inset-0 sm:mx-auto sm:my-auto sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-2xl sm:border sm:shadow-[0_24px_60px_rgba(10,27,77,0.22)]"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border-card px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-krossland-orange">
              Get a Quote
            </p>
            <h2
              id="quote-modal-title"
              className="mt-1 text-lg font-extrabold text-krossland-navy sm:text-xl"
            >
              Request Your Free Quote
            </h2>
            <p className="mt-1.5 text-xs font-semibold text-krossland-blue sm:text-sm">
              {contactResponseTime}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close quote form"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-krossland-navy transition-colors hover:bg-krossland-blue/5"
          >
            <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          <ContactForm key={formKey} embedded />
        </div>
      </div>
    </>,
    document.body,
  );
}
