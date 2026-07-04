"use client";

import { useState } from "react";
import QuoteFormModal from "@/components/contact/QuoteFormModal";
import { whatsappUrl } from "@/components/contact/contact-data";

function SendIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export default function HeroActions() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <div className="mt-6 flex w-full flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:w-auto">
        <button
          type="button"
          onClick={() => setQuoteOpen(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-krossland-orange px-4 py-3 text-sm font-semibold text-white shadow-card transition-colors hover:bg-orange-hover sm:w-auto sm:px-5 sm:py-2.5"
        >
          Get Free Quote
          <SendIcon />
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-krossland-blue/30 bg-krossland-blue/10 px-4 py-3 text-sm font-semibold text-krossland-blue shadow-card transition-colors hover:bg-krossland-blue/15 sm:w-auto sm:px-5 sm:py-2.5"
        >
          <ChatIcon />
          Start a Chat
        </a>
      </div>

      <QuoteFormModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
