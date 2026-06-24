"use client";

import { type ReactNode } from "react";

type ProcessCardProps = {
  children: ReactNode;
  attached?: boolean;
};

export default function ProcessCard({ children, attached = false }: ProcessCardProps) {
  return (
    <div className="process-card group cursor-default">
      <div
        className={`process-card-inner relative overflow-hidden bg-krossland-navy p-4 text-white sm:p-5 sm:py-6 ${
          attached
            ? "rounded-none shadow-none"
            : "rounded-2xl shadow-[0_16px_40px_rgba(10,27,77,0.22)]"
        }`}
      >
        <div
          className="process-card-shine pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-krossland-orange/25 via-transparent to-krossland-blue/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
