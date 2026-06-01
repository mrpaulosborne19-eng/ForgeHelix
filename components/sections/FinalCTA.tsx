import Link from "next/link";
import { HelixCorner } from "@/components/HelixCorner";
import { brand } from "@/content/site";

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="final-cta relative overflow-hidden py-22 px-5 md:py-40 md:px-8 text-left bg-cta-bg text-cta-fg"
    >
      <div
        className="absolute pointer-events-none -right-40 -bottom-40 md:-right-[100px] md:-bottom-[100px]"
        style={{ color: "var(--color-cta-fg)" }}
      >
        <HelixCorner size={480} opacity={0.06} />
      </div>

      <div className="relative z-[2] max-w-[1100px] mx-auto">
        <div
          className="reveal font-mono text-[0.75rem] md:text-[0.8125rem] tracking-[0.12em] uppercase mb-5 md:mb-8"
          style={{
            color:
              "color-mix(in srgb, var(--color-accent) 75%, var(--color-cta-fg))",
          }}
        >
          08 / Get in touch
        </div>

        <h2
          className="reveal text-cta-fg mb-8 md:mb-12 max-w-[900px]"
          style={{
            fontSize: "clamp(2.25rem, 6vw, 5rem)",
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
          }}
        >
          Show us what you do.
          <br />
          <em className="italic text-cta-fg/60">
            We&apos;ll show you what it could&nbsp;look&nbsp;like.
          </em>
        </h2>

        <div className="reveal flex gap-[10px] flex-wrap">
          <Link href="#book" className="btn-primary final-primary">
            Book a discovery call <span className="arrow">→</span>
          </Link>
          <Link
            href={`mailto:${brand.email}`}
            className="btn-secondary final-secondary"
          >
            {brand.email}
          </Link>
        </div>

        <div className="reveal flex gap-5 md:gap-8 mt-10 md:mt-16 flex-wrap">
          <span className="font-mono text-[0.6875rem] md:text-[0.75rem] tracking-[0.12em] uppercase text-cta-fg/60">
            No pressure
          </span>
          <span className="font-mono text-[0.6875rem] md:text-[0.75rem] tracking-[0.12em] uppercase text-cta-fg/60">
            No long contracts
          </span>
          <span className="font-mono text-[0.6875rem] md:text-[0.75rem] tracking-[0.12em] uppercase text-cta-fg/60">
            Reply within one business day
          </span>
        </div>
      </div>
    </section>
  );
}
