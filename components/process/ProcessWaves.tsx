const WAVE_STRANDS = Array.from({ length: 11 }, (_, index) => {
  const y = 52 + index * 5.5;
  const swing = 22 - index * 0.8;

  return {
    d: `M-20 ${y} C220 ${y - swing} 460 ${y + swing * 0.85} 720 ${y - swing * 0.55} C980 ${y + swing * 0.7} 1220 ${y - swing * 0.45} 1460 ${y + swing * 0.25}`,
    opacity: 0.14 + index * 0.025,
    className: `process-wave-strand process-wave-strand-${(index % 3) + 1}`,
  };
});

export default function ProcessWaves() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden sm:h-32 lg:h-36"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#eef4fb] via-[#f5f9fd]/80 to-transparent" />

      <svg
        className="process-wave-mesh absolute bottom-0 h-full w-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        {WAVE_STRANDS.map((strand, index) => (
          <path
            key={index}
            className={strand.className}
            d={strand.d}
            fill="none"
            stroke="#1e63ff"
            strokeOpacity={strand.opacity}
            strokeWidth="1"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}
