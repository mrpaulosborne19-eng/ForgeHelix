import Link from "next/link";
import { tiers } from "@/content/site";

export function Pricing() {
  return (
    <section id="pricing" className="py-40 px-8">
      <div className="max-w-[1100px] mx-auto mb-24 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-8 md:gap-16 md:items-end">
        <div className="reveal">
          <span className="eyebrow">03 / Pricing</span>
        </div>
        <div className="reveal">
          <h2 className="h2">
            Real numbers, on the page.
            <br />
            No &ldquo;contact us for a quote.&rdquo;
          </h2>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 border-t md:border-t-0 border-border">
        {tiers.map((tier, i) => (
          <div
            key={tier.name}
            className={[
              "reveal py-12 border-b border-border md:border-b-0",
              "md:px-10 md:border-r md:border-border",
              i === 0 ? "md:pl-0" : "",
              i === tiers.length - 1 ? "md:pr-0 md:border-r-0" : "",
              tier.highlighted
                ? "md:bg-surface md:py-16 md:border-l md:border-border md:-mx-px relative"
                : "",
            ].join(" ")}
          >
            <div className="font-mono text-[0.8125rem] tracking-[0.12em] uppercase text-fg-muted mb-6">
              {tier.name}
            </div>
            <div className="font-display text-[3rem] tracking-[-0.03em] leading-none mb-2">
              <span className="text-[1.5rem] text-fg-muted align-top mr-1 leading-[1.5]">
                $
              </span>
              {tier.price}
            </div>
            <p className="text-fg-muted text-[0.9375rem] mb-8 min-h-12">
              {tier.tagline}
            </p>
            <ul className="list-none mb-8">
              {tier.features.map((feature) => (
                <li
                  key={feature}
                  className={`py-2.5 border-t text-[0.9375rem] flex items-baseline gap-3 ${tier.highlighted ? "border-t-fg/[0.08]" : "border-t-border"}`}
                >
                  <span className="text-accent font-medium flex-shrink-0">
                    —
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link href="#contact" className="btn-text">
              Start here →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
