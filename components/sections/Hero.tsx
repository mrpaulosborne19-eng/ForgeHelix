import Link from "next/link";
import { heroMeta } from "@/content/site";

// Foreground colors locked for legibility against the fixed photo background.
const HERO_FG = "#FFFFFF";
const HERO_FG_MUTED = "rgba(255,255,255,0.82)";
const HERO_RULE = "rgba(255,255,255,0.22)";
const HERO_ITALIC = "#D6E0F0"; // slightly cooler off-white for the italic punchline

export function Hero() {
  return (
    <section
      className="hero-section relative overflow-hidden pt-14 px-5 pb-24 md:pt-24 md:px-8 md:pb-40"
      style={{
        minHeight: "92vh",
        isolation: "isolate",
      }}
    >
      {/* Photo layer — separate element so it can slow-zoom on load */}
      <div
        className="hero-bg"
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/marketing/hero-bg.jpg')",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          transform: "scale(1.08)",
          zIndex: -2,
        }}
      />

      {/* Directional overlay — heavy on left (text side), lighter on right (photo side) */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(95deg, rgba(8,10,14,0.78) 0%, rgba(8,10,14,0.55) 45%, rgba(8,10,14,0.20) 100%), linear-gradient(180deg, rgba(8,10,14,0.10) 0%, rgba(8,10,14,0.00) 30%, rgba(8,10,14,0.55) 100%)",
          pointerEvents: "none",
          zIndex: -1,
        }}
      />

      <div
        className="relative max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-24 lg:items-end"
        style={{ zIndex: 1 }}
      >
        <div>
          <div
            className="reveal flex items-center gap-[14px] mb-6 md:mb-8"
            style={{ ["--reveal-delay" as string]: "40ms" }}
          >
            <span
              style={{
                display: "block",
                width: "32px",
                height: "1px",
                background: HERO_FG_MUTED,
                flex: "none",
              }}
            />
            <span className="eyebrow" style={{ color: HERO_FG_MUTED }}>
              Websites for small business · Silverthorne, CO
            </span>
          </div>

          {/* H1 with word-by-word cinematic reveal */}
          <h1
            className="hero-h1 display-h1 mb-6 md:mb-10"
            style={{ color: HERO_FG }}
          >
            <span className="hero-h1-line">
              <span className="hero-h1-word">Look&nbsp;the&nbsp;way</span>
            </span>
            <span className="hero-h1-line">
              <span className="hero-h1-word">your&nbsp;</span>
              <span className="hero-h1-word">work</span>
            </span>
            <span className="hero-h1-line">
              <span
                className="hero-h1-word italic font-normal"
                style={{ color: HERO_ITALIC, fontStyle: "italic" }}
              >
                actually&nbsp;is.
              </span>
            </span>
          </h1>

          <p
            className="reveal text-[1.0625rem] md:text-[1.25rem] leading-[1.55] mb-8 md:mb-12 max-w-[540px]"
            style={{
              color: HERO_FG_MUTED,
              ["--reveal-delay" as string]: "380ms",
            }}
          >
            Custom websites for trades, studios, and the local businesses that
            run on phone calls. Built in one to three weeks, priced honestly,
            and shipped from Silverthorne, Colorado.
          </p>

          <div
            className="reveal flex gap-[10px] flex-wrap"
            style={{ ["--reveal-delay" as string]: "480ms" }}
          >
            <Link href="#book" className="btn-primary">
              Book a discovery call <span className="arrow">→</span>
            </Link>
            <Link
              href="#pricing"
              className="btn-secondary"
              style={{
                borderColor: HERO_FG,
                color: HERO_FG,
                background: "rgba(255,255,255,0.06)",
              }}
            >
              See pricing ↓
            </Link>
          </div>
        </div>

        <aside
          className="reveal self-start lg:self-end pt-2 lg:pt-0 lg:pl-7"
          style={{
            borderTop: `1px solid ${HERO_RULE}`,
            borderLeft: "none",
            ["--reveal-delay" as string]: "560ms",
          }}
        >
          <style>{`
            @media (min-width: 1024px) {
              .hero-meta-aside {
                border-top: none !important;
                border-left: 1px solid ${HERO_RULE} !important;
              }
            }
          `}</style>
          {heroMeta.map((row, i) => (
            <div
              key={row.label}
              className="hero-meta-aside"
              style={{
                padding: "14px 0",
                borderBottom:
                  i < heroMeta.length - 1
                    ? `1px solid ${HERO_RULE}`
                    : "none",
              }}
            >
              <div
                className="meta-label mb-1.5"
                style={{ color: HERO_FG_MUTED }}
              >
                {row.label}
              </div>
              <div
                className="font-display text-[1.375rem] md:text-[1.5rem] tracking-[-0.02em]"
                style={{ color: HERO_FG }}
              >
                {row.value}
              </div>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
