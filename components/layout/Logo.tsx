import { Orbitron } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const wordmarkFont = Orbitron({
  subsets: ["latin"],
  weight: "700",
});

function LogoWings({ mirrored = false }: { mirrored?: boolean }) {
  const lines = [
    { width: "w-[1.25rem] sm:w-[1.45rem]" },
    { width: "w-[0.95rem] sm:w-[1.1rem]" },
    { width: "w-[0.65rem] sm:w-[0.8rem]" },
  ];

  return (
    <span
      className={`flex shrink-0 flex-col justify-center gap-[3px] py-0.5 ${
        mirrored ? "items-start" : "items-end"
      }`}
      aria-hidden="true"
    >
      {lines.map((line) => (
        <span
          key={line.width}
          className={`logo-wing-line ${line.width} ${
            mirrored ? "logo-wing-line-mirror" : ""
          }`}
        />
      ))}
    </span>
  );
}

export default function Logo() {
  return (
    <Link
      href="/"
      className="group flex min-w-0 max-w-[calc(100vw-3.5rem)] items-center gap-2 sm:max-w-none sm:gap-2.5 lg:gap-3"
      aria-label="KrossLand Global Logistics — Home"
    >
      <Image
        src="/images/image.png"
        alt=""
        width={80}
        height={80}
        className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-[4.5rem] lg:w-[4.5rem]"
        priority
      />

      <div className="flex min-w-0 flex-col justify-center">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <LogoWings />

          <span
            className={`${wordmarkFont.className} logo-wordmark-metal inline-flex items-baseline text-[1.05rem] leading-none tracking-[0.05em] sm:text-[1.35rem] lg:text-[1.65rem]`}
          >
            <span>KROSS</span>
            <span>L</span>
            <span className="logo-wordmark-a-slot">
              <span className="logo-wordmark-a-ref" aria-hidden="true">
                O
              </span>
              <span className="logo-wordmark-a" aria-hidden="true" />
            </span>
            <span>ND</span>
          </span>

          <LogoWings mirrored />
        </div>

        <span className="mt-1 text-[8px] font-bold uppercase leading-tight tracking-[0.14em] text-krossland-navy/55 transition-colors group-hover:text-krossland-blue/80 sm:mt-1.5 sm:text-[9px] lg:text-[10px] lg:tracking-[0.16em]">
          Global Shipping &amp; Logistics
        </span>
      </div>
    </Link>
  );
}
