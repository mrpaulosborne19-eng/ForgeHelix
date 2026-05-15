import Link from "next/link";
import { brand } from "@/content/site";

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-40 px-8 text-left bg-cta-bg text-cta-fg"
    >
      <svg
        className="absolute -right-[100px] -bottom-[100px] w-[480px] h-[480px] opacity-[0.06] text-cta-fg pointer-events-none"
        viewBox="0 0 480 480"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        aria-hidden
      >
        <path d="M40 40 C 240 140, 240 340, 440 440" />
        <path d="M40 440 C 240 340, 240 140, 440 40" />
      </svg>

      <div className="relative z-[2] max-w-[1100px] mx-auto">
        <div className="reveal font-mono text-[0.8125rem] tracking-[0.12em] uppercase mb-8 text-cta-fg/60">
          07 / Get in touch
        </div>

        <h2
          className="reveal text-cta-fg mb-12 max-w-[900px]"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
          }}
        >
          Show us what you do.
          <br />
          <em className="italic text-cta-fg/60">
            We&apos;ll show you what it could&nbsp;look&nbsp;like.
          </em>
        </h2>

        <div className="reveal flex gap-3 flex-wrap">
          <Link
            href="#"
            className="btn-primary"
            style={{
              background: "var(--color-cta-fg)",
              color: "var(--color-cta-bg)",
            }}
          >
            Book a discovery call <span className="arrow">→</span>
          </Link>
          <Link
            href={`mailto:${brand.email}`}
            className="btn-secondary"
            style={{
              borderColor: "var(--color-cta-fg)",
              color: "var(--color-cta-fg)",
            }}
          >
            {brand.email}
          </Link>
        </div>

        <div className="reveal flex gap-8 mt-16 flex-wrap">
          <span className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-cta-fg/60">
            No pressure
          </span>
          <span className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-cta-fg/60">
            No long contracts
          </span>
          <span className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-cta-fg/60">
            Reply within one business day
          </span>
        </div>
      </div>
    </section>
  );
}
