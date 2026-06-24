"use client";

import { useState } from "react";
import AdvantageCard from "./AdvantageCard";
import type { Advantage } from "./why-choose-data";
import { advantages } from "./why-choose-data";

const LAYER_PEEK = 22;
const LAYER_INSET = 10;

function StackPeek({
  advantage,
  stackPosition,
}: {
  advantage: Advantage;
  stackPosition: number;
}) {
  const inset = stackPosition * LAYER_INSET;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 transition-all duration-300 ease-out"
      style={{
        top: "100%",
        marginTop: `${(stackPosition - 1) * LAYER_PEEK}px`,
        paddingLeft: inset,
        paddingRight: inset,
        zIndex: 20 - stackPosition,
      }}
      aria-hidden="true"
    >
      <div
        className={`overflow-hidden rounded-b-2xl border border-t-0 bg-gradient-to-br shadow-[0_8px_22px_-6px_rgba(10,27,77,0.16)] ${advantage.cardGradient} ${advantage.borderColor}`}
        style={{ height: `${LAYER_PEEK}px` }}
      />
    </div>
  );
}

export default function AdvantageStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeAdvantage = advantages[activeIndex];
  const backLayers = advantages.length - 1;

  function goToNext() {
    setActiveIndex((current) => (current + 1) % advantages.length);
  }

  return (
    <div className="mt-5 sm:hidden">
      <div className="mx-auto w-full max-w-md">
        <div className="relative">
          {advantages.map((advantage, index) => {
            const stackPosition =
              (index - activeIndex + advantages.length) % advantages.length;

            if (stackPosition === 0) {
              return null;
            }

            return (
              <StackPeek
                key={`peek-${advantage.title}`}
                advantage={advantage}
                stackPosition={stackPosition}
              />
            );
          })}

          <div
            className="relative z-30 cursor-pointer transition-transform duration-300 active:scale-[0.99]"
            onClick={goToNext}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                goToNext();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`${activeAdvantage.title}. Show next advantage.`}
          >
            <AdvantageCard
              key={activeAdvantage.title}
              advantage={activeAdvantage}
              index={activeIndex}
              stacked
              className="rounded-b-none border-b-0 shadow-[0_14px_36px_-10px_rgba(10,27,77,0.2)]"
            />
          </div>
        </div>

        <div
          className="pointer-events-none"
          style={{ height: `${backLayers * LAYER_PEEK}px` }}
          aria-hidden="true"
        />
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {advantages.map((advantage, index) => (
          <button
            key={advantage.title}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? `w-5 ${advantage.accentLine}`
                : "w-1.5 bg-krossland-navy/15"
            }`}
            aria-label={`Show ${advantage.title}`}
            aria-current={index === activeIndex ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
