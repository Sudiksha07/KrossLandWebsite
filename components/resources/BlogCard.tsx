"use client";

import Image from "next/image";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { BlogPost } from "./resources-data";

export default function BlogCard({ post }: { post: BlogPost }) {
  const [open, setOpen] = useState(false);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-border-card bg-bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-krossland-blue/20 hover:shadow-[0_12px_28px_rgba(10,27,77,0.12)] ${
        open ? "h-auto" : "min-h-[30rem] sm:min-h-[32rem]"
      }`}
    >
      <div className="relative h-44 shrink-0 overflow-hidden sm:h-48">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-krossland-navy/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-krossland-blue">
          {post.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-text-light">
          {post.readTime}
        </p>
        <h3 className="mt-2 line-clamp-2 text-base font-extrabold leading-snug text-krossland-navy transition-colors group-hover:text-krossland-blue sm:text-lg">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm font-medium leading-relaxed text-krossland-blue/80">
          {post.excerpt}
        </p>
        <p
          className={`mt-3 text-sm leading-relaxed text-text-secondary ${
            open ? "" : "line-clamp-3"
          }`}
        >
          {post.content[0]}
        </p>

        <div className={`mt-auto border-t border-border-card pt-4 ${open ? "mt-4" : ""}`}>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className="flex w-full items-center justify-between gap-2 text-left text-sm font-semibold text-krossland-orange transition-colors hover:text-orange-hover"
          >
            {open ? "Show less" : "Read full article"}
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {open ? (
            <div className="mt-3 space-y-3">
              {post.content.slice(1).map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="text-sm leading-relaxed text-text-secondary"
                >
                  {paragraph}
                </p>
              ))}
              {post.highlights ? (
                <ul className="mt-4 space-y-2">
                  {post.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-krossland-orange/15 text-krossland-orange">
                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span className="text-xs text-krossland-navy sm:text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
