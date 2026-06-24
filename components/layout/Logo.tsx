import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex min-w-0 max-w-[calc(100vw-3.5rem)] items-center gap-2 sm:max-w-none sm:gap-2.5 lg:gap-3"
    >
      <Image
        src="/images/image.png"
        alt="KrossLand Global Logistics"
        width={80}
        height={80}
        className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-[4.5rem] lg:w-[4.5rem]"
        priority
      />

      <div className="flex min-w-0 flex-col justify-center">
        <span className="text-base font-extrabold uppercase leading-none tracking-wide text-krossland-navy sm:text-lg lg:text-[1.85rem]">
          KrossLand
        </span>
        <span className="mt-0.5 text-[9px] font-bold uppercase leading-tight tracking-[0.12em] text-krossland-orange sm:mt-1 sm:text-[10px] lg:text-[0.68rem] lg:tracking-[0.14em]">
          Global Shipping &amp; Logistics
        </span>
      </div>
    </Link>
  );
}
