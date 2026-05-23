import Link from "next/link";
import { heroMeta } from "@/content/site";

// Foreground colors locked for legibility against the fixed photo background.
const HERO_FG = "#FFFFFF";
const HERO_FG_MUTED = "rgba(255,255,255,0.78)";
const HERO_RULE = "rgba(255,255,255,0.22)";
const HERO_ITALIC = "#D6E0F0"; // slightly cooler off-white for the italic punchline

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pt-14 px-5 pb-24 md:pt-24 md:px-8 md:pb-40"
      style={{
        backgroundImage: "url('/marketing/hero-bg.jpg')",
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "85vh",
      }}
    >
      {/* Scrim — keeps text legible across the photo */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(8,10,14,0.62) 0%, rgba(8,10,14,0.48) 50%, rgba(8,10,14,0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="relative max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-24 lg:items-end"
        style={{ zIndex: 1 }}
      >
        <div>
          <div className="reveal flex items-center gap-[14px] mb-6 md:mb-8">
            <span
              style={{
                display: "block",
                width: "32px",
                height: "1px",
                background: HERO_FG_MUTED,
                flex: "none",
              }}
            />
            <span
              className="eyebrow"
              style={{ color: HERO_FG_MUTED }}
            >
              Websites for small business
            </span>
          </div>

          <h1
            className="reveal display-h1 mb-6 md:mb-10"
            style={{ color: HERO_FG }}
          >
            Look the way
            <br />
            your work{" "}
            <em
              className="italic font-normal"
              style={{ color: HERO_ITALIC }}
            >
              actually&nbsp;is.
            </em>
          </h1>

          <p
            className="reveal text-[1.0625rem] md:text-[1.25rem] leading-[1.55] mb-8 md:mb-12 max-w-[540px]"
            style={{ color: HERO_FG_MUTED }}
          >
            Premium websites for trades, studios, and the people who run
            them — built in one to three weeks, priced like a small business
            can actually afford.
          </p>

          <div className="reveal flex gap-[10px] flex-wrap">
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
              See pricing
            </Link>
          </div>
        </div>

        <aside
          className="reveal self-start lg:self-end pt-2 lg:pt-0 lg:pl-7"
          style={{
            borderTop: `1px solid ${HERO_RULE}`,
            borderLeft: "none",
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
