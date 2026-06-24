import { type ReactNode } from "react";
import AnimateIn from "./AnimateIn";

export type SectionHeadingLayout = "left" | "split" | "right" | "center";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  layout?: SectionHeadingLayout;
  className?: string;
  as?: "h1" | "h2";
};

function EyebrowLeft({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="h-4 w-1 shrink-0 rounded-full bg-krossland-orange"
        aria-hidden="true"
      />
      <p className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-krossland-blue sm:text-[13px]">
        {label}
      </p>
      <span
        className="hidden h-px flex-1 bg-border-card sm:block"
        aria-hidden="true"
      />
    </div>
  );
}

function EyebrowRight({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-end gap-3">
      <span
        className="hidden h-px flex-1 bg-border-card sm:block"
        aria-hidden="true"
      />
      <p className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-krossland-blue sm:text-[13px]">
        {label}
      </p>
      <span
        className="h-4 w-1 shrink-0 rounded-full bg-krossland-orange"
        aria-hidden="true"
      />
    </div>
  );
}

function EyebrowSplit({ label }: { label: string }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-krossland-blue sm:text-[13px]">
      {label}
    </p>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  layout = "left",
  className = "",
  as: HeadingTag = "h2",
}: SectionHeadingProps) {
  if (layout === "center") {
    return (
      <div className={`mx-auto max-w-3xl text-center ${className}`}>
        <AnimateIn delay={0}>
          <div className="flex flex-col items-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-krossland-blue sm:text-[13px]">
              {eyebrow}
            </p>
            <span
              className="mt-2 h-0.5 w-10 rounded-full bg-krossland-orange"
              aria-hidden="true"
            />
          </div>
        </AnimateIn>
        <AnimateIn delay={100}>
          <HeadingTag className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-krossland-navy sm:mt-5 sm:text-4xl lg:text-[2.75rem]">
            {title}
          </HeadingTag>
        </AnimateIn>
        {description ? (
          <AnimateIn delay={180}>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary sm:mt-5 sm:text-base">
              {description}
            </p>
          </AnimateIn>
        ) : null}
      </div>
    );
  }

  if (layout === "split") {
    return (
      <div className={`${className}`}>
        <div className="lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10 xl:gap-14">
          <div>
            <AnimateIn delay={0}>
              <EyebrowSplit label={eyebrow} />
            </AnimateIn>
            <AnimateIn delay={100}>
              <HeadingTag className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-krossland-navy sm:mt-4 sm:text-4xl lg:text-[2.75rem]">
                {title}
              </HeadingTag>
            </AnimateIn>
          </div>

          {description ? (
            <AnimateIn delay={180}>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary sm:mt-5 sm:text-base lg:mt-0 lg:pb-1 lg:text-right">
                {description}
              </p>
            </AnimateIn>
          ) : null}
        </div>
      </div>
    );
  }

  if (layout === "right") {
    return (
      <div className={`ml-auto max-w-2xl text-left sm:text-right ${className}`}>
        <AnimateIn delay={0}>
          <EyebrowRight label={eyebrow} />
        </AnimateIn>
        <AnimateIn delay={100}>
          <HeadingTag className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-krossland-navy sm:mt-4 sm:text-4xl lg:text-[2.75rem]">
            {title}
          </HeadingTag>
        </AnimateIn>
        {description ? (
          <AnimateIn delay={180}>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:mt-5 sm:ml-auto sm:max-w-lg sm:text-base">
              {description}
            </p>
          </AnimateIn>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`max-w-2xl ${className}`}>
      <AnimateIn delay={0}>
        <EyebrowLeft label={eyebrow} />
      </AnimateIn>
      <AnimateIn delay={100}>
        <HeadingTag className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-krossland-navy sm:mt-5 sm:text-4xl lg:text-[2.75rem]">
          {title}
        </HeadingTag>
      </AnimateIn>
      {description ? (
        <AnimateIn delay={180}>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:mt-5 sm:text-base">
            {description}
          </p>
        </AnimateIn>
      ) : null}
    </div>
  );
}
