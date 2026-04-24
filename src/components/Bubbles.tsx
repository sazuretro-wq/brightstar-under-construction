const BUBBLES = [
  { size: 56,  top: "8%",  left: "6%",   delay: "0s",    duration: "8s",  slow: false },
  { size: 30,  top: "22%", left: "3%",   delay: "2.1s",  duration: "10s", slow: true  },
  { size: 72,  top: "55%", left: "9%",   delay: "4s",    duration: "7.5s",slow: false },
  { size: 22,  top: "78%", left: "18%",  delay: "1s",    duration: "11s", slow: true  },
  { size: 44,  top: "88%", left: "35%",  delay: "3.5s",  duration: "9s",  slow: false },
  { size: 38,  top: "12%", right: "8%",  delay: "1.8s",  duration: "9.5s",slow: false },
  { size: 60,  top: "42%", right: "5%",  delay: "0.5s",  duration: "8.5s",slow: false },
  { size: 26,  top: "68%", right: "12%", delay: "3s",    duration: "10.5s",slow: true },
  { size: 18,  top: "30%", right: "22%", delay: "5s",    duration: "12s", slow: true  },
  { size: 48,  top: "82%", right: "28%", delay: "2.5s",  duration: "8s",  slow: false },
];

function Bubble({ size, delay, duration, slow }: { size: number; delay: string; duration: string; slow: boolean }) {
  const r = size / 2 - 2;
  const cx = size / 2;
  const cy = size / 2;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`bubble absolute ${slow ? "animate-[float-slow_var(--dur)_ease-in-out_var(--delay)_infinite]" : "animate-[float_var(--dur)_ease-in-out_var(--delay)_infinite]"}`}
      style={{ "--dur": duration, "--delay": delay } as React.CSSProperties}
      aria-hidden="true"
    >
      <circle
        cx={cx} cy={cy} r={r}
        fill="rgba(255,255,255,0.30)"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.5"
      />
      {/* specular highlight */}
      <ellipse
        cx={cx - r * 0.28}
        cy={cy - r * 0.32}
        rx={r * 0.28}
        ry={r * 0.16}
        fill="rgba(255,255,255,0.55)"
        transform={`rotate(-35 ${cx - r * 0.28} ${cy - r * 0.32})`}
      />
      {/* lime tint at bottom */}
      <circle
        cx={cx} cy={cy + r * 0.5}
        r={r * 0.4}
        fill="rgba(155, 203, 60, 0.10)"
      />
    </svg>
  );
}

export default function Bubbles() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top:   b.top,
            left:  "left"  in b ? b.left  : undefined,
            right: "right" in b ? b.right : undefined,
          }}
        >
          <Bubble size={b.size} delay={b.delay} duration={b.duration} slow={b.slow} />
        </div>
      ))}
    </div>
  );
}
