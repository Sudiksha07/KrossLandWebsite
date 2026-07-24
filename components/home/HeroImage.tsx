import Image from "next/image";

const IMAGE_MASK = [
  // Removed left blur/fade - image starts normally from left
  "linear-gradient(to right, #000 0%, #000 94%, transparent 100%)",

  // Keep top/bottom fade
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 12%, #000 22%, #000 70%, rgba(0,0,0,0.5) 84%, transparent 100%)",
].join(", ");

const imageProps = {
  src: "/images/home.png",
  alt: "KrossLand global logistics — air, sea and land freight",
  fill: true as const,
  priority: true,
};

function EdgeMelt({
  position,
}: {
  position: "top" | "bottom";
}) {
  const styles = {
    top: {
      className: "inset-x-0 top-0 h-32 backdrop-blur-[10px]",
      mask: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 100%)",
    },
    bottom: {
      className: "inset-x-0 bottom-0 h-[32%] backdrop-blur-[12px]",
      mask: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)",
    },
  }[position];

  return (
    <div
      className={`pointer-events-none absolute z-10 ${styles.className}`}
      style={{
        WebkitMaskImage: styles.mask,
        maskImage: styles.mask,
      }}
      aria-hidden="true"
    />
  );
}

export default function HeroImage() {
  return (
    <>
      {/* Mobile */}
      <div className="relative aspect-[1672/941] w-full lg:hidden">
        <Image
          {...imageProps}
          className="object-contain object-center"
          sizes="100vw"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#eaf2fb] via-[#eaf2fb]/70 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Desktop */}
      <div className="relative hidden lg:col-start-2 lg:row-start-1 lg:-ml-6 lg:block lg:min-h-[560px] xl:-ml-8">
        <div className="absolute inset-0 w-[calc(100%+4rem)] overflow-hidden xl:w-[calc(100%+6rem)]">
          <Image
            {...imageProps}
            className="object-contain object-[88%_100%]"
            style={{
              WebkitMaskImage: IMAGE_MASK,
              maskImage: IMAGE_MASK,
              WebkitMaskComposite: "source-in",
              maskComposite: "intersect",
            }}
            sizes="62vw"
          />

          {/* Only top and bottom blur */}
          <EdgeMelt position="top" />
          <EdgeMelt position="bottom" />
        </div>
      </div>
    </>
  );
}