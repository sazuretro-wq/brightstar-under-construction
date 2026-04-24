export default function BrightStarLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline font-bold tracking-tight select-none ${className}`}
      aria-label="BrightStar"
    >
      {/* BRiGHT — navy, with the lowercase i dot preserved */}
      <span className="text-navy">
        BR
        <span className="relative">
          i
          <span
            aria-hidden="true"
            className="absolute -top-[0.35em] left-1/2 -translate-x-1/2 w-[0.22em] h-[0.22em] rounded-full bg-lime"
          />
        </span>
        GHT
      </span>
      {/* STAR — lime */}
      <span className="text-lime">STAR</span>
    </span>
  );
}
