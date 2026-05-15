import Link from "next/link";
import { heroMeta } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 px-8 pb-40">
      <svg
        className="absolute -right-[60px] top-10 w-60 h-60 opacity-[0.18] pointer-events-none text-accent hidden md:block"
        viewBox="0 0 240 240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        aria-hidden
      >
        <path d="M30 30 C 120 80, 120 160, 210 210" />
        <path d="M30 210 C 120 160, 120 80, 210 30" />
        <path
          d="M50 60 C 130 100, 130 140, 210 180"
          strokeWidth="0.5"
          opacity="0.6"
        />
        <path
          d="M30 80 C 120 110, 120 130, 210 160"
          strokeWidth="0.5"
          opacity="0.6"
        />
      </svg>

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-16 lg:gap-24 lg:items-end">
        <div>
          <div className="reveal flex items-center gap-[14px] mb-8">
            <span className="flex-none w-8 h-px bg-fg-muted" />
            <span className="eyebrow">Websites for small business</span>
          </div>

          <h1 className="reveal display-h1 mb-10">
            Look the way
            <br />
            your work{" "}
            <em className="not-italic-fix italic text-accent font-normal">
              actually&nbsp;is.
            </em>
          </h1>

          <p className="reveal text-[1.25rem] leading-[1.55] text-fg-muted mb-12 max-w-[540px]">
            Premium websites for trades, studios, and the people who run
            them — built in two to three weeks, priced like a small business
            can actually afford.
          </p>

          <div className="reveal flex gap-3 flex-wrap">
            <Link href="#contact" className="btn-primary">
              Book a discovery call <span className="arrow">→</span>
            </Link>
            <Link href="#pricing" className="btn-secondary">
              See pricing
            </Link>
          </div>
        </div>

        <aside className="reveal self-end border-l border-border pl-7">
          {heroMeta.map((row, i) => (
            <div
              key={row.label}
              className={`py-[18px] ${i < heroMeta.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="font-mono text-[0.75rem] tracking-[0.12em] uppercase text-fg-muted mb-1.5">
                {row.label}
              </div>
              <div className="font-display text-[1.5rem] tracking-[-0.02em]">
                {row.value}
              </div>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
