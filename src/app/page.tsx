import BrightStarLogo from "@/components/BrightStarLogo";
import Bubbles from "@/components/Bubbles";

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0 mt-0.5">
      <path
        d="M2.5 4.167A1.667 1.667 0 0 1 4.167 2.5h2.083l1.25 3.333-1.458 1.459a10.833 10.833 0 0 0 4.583 4.583l1.458-1.458 3.334 1.25v2.083A1.667 1.667 0 0 1 15.833 15.5C8.417 15.5 2.5 9.583 2.5 4.167Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0 mt-0.5">
      <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.5 7l7.5 5 7.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-lime mb-5">
      <span aria-hidden="true">■</span>
      {children}
      <span aria-hidden="true">■</span>
    </p>
  );
}

export default function Page() {
  return (
    <>
      <Bubbles />

      {/* Header */}
      <header className="relative z-10 px-6 py-5 sm:px-10">
        <BrightStarLogo className="text-xl sm:text-2xl" />
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-10 sm:py-14">
        <div className="w-full max-w-2xl flex flex-col gap-5">

          {/* Hero card */}
          <div className="bg-surface rounded-2xl shadow-xl px-8 py-12 sm:px-12 sm:py-14 text-center">
            <Eyebrow>Under Construction</Eyebrow>

            {/* Brand graphic — clean icon with sparkle rays */}
            <div className="flex justify-center mb-6" aria-hidden="true">
              <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
                <circle cx="36" cy="36" r="30" fill="#E3E9F5" />
                <circle cx="36" cy="36" r="20" fill="none" stroke="#9BCB3C" strokeWidth="2.5" strokeDasharray="5 3.5" />
                <circle cx="36" cy="36" r="9"  fill="none" stroke="#142847" strokeWidth="2.5" />
                <circle cx="36" cy="36" r="3.5" fill="#142847" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <line
                      key={i}
                      x1={36 + Math.cos(rad) * 24}
                      y1={36 + Math.sin(rad) * 24}
                      x2={36 + Math.cos(rad) * 31}
                      y2={36 + Math.sin(rad) * 31}
                      stroke="#9BCB3C"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  );
                })}
              </svg>
            </div>

            <h1 className="text-navy font-bold text-[clamp(1.8rem,5vw,2.75rem)] leading-tight mb-5">
              🧼 We&apos;re Doing a Deep Clean!
            </h1>

            <p className="text-ink text-lg sm:text-xl leading-relaxed mb-2">
              Our website is getting the full BrightStar treatment—
              <br className="hidden sm:block" />
              cleaned, polished, and refreshed ✨
            </p>
            <p className="text-muted text-base sm:text-lg">
              We&apos;ll be back soon looking spotless!
            </p>
          </div>

          {/* Contact card */}
          <div className="bg-surface rounded-2xl shadow-md px-8 py-8 sm:px-12">
            <Eyebrow>Contact Us</Eyebrow>

            <address className="not-italic flex flex-col gap-4">
              {/* Phone */}
              <a
                href="tel:+16515923468"
                className="flex items-start gap-3 text-ink hover:text-lime transition-colors group"
              >
                <span className="text-lime group-hover:text-navy transition-colors">
                  <PhoneIcon />
                </span>
                <span className="text-base sm:text-lg font-medium">(651) 592-3468</span>
              </a>

              {/* Emails */}
              <div className="flex items-start gap-3 text-ink">
                <span className="text-lime shrink-0 mt-0.5">
                  <MailIcon />
                </span>
                <div className="flex flex-col gap-1">
                  <a
                    href="mailto:mikias@brightstarservicesmn.com"
                    className="text-base sm:text-lg font-medium hover:text-lime transition-colors break-all"
                  >
                    mikias@brightstarservicesmn.com
                  </a>
                  <a
                    href="mailto:brightstarmn228@gmail.com"
                    className="text-sm sm:text-base text-muted hover:text-lime transition-colors break-all"
                  >
                    brightstarmn228@gmail.com
                  </a>
                </div>
              </div>
            </address>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-xs text-muted px-4">
        © {new Date().getFullYear()} Brightstar Cleaning and Maintenance · Minneapolis, MN
      </footer>
    </>
  );
}
