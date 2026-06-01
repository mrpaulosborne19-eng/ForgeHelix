import Link from "next/link";
import { tiers } from "@/content/site";

export function Pricing() {
  return (
    <section id="pricing" className="py-22 px-5 md:py-40 md:px-8">
      <div className="max-w-[1100px] mx-auto mb-12 md:mb-24 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-4 md:gap-16 md:items-end">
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
              "reveal tier-card py-8 border-b border-border md:border-b-0",
              "md:px-10 md:py-12 md:border-r md:border-border",
              i === 0 ? "md:pl-0" : "",
              i === tiers.length - 1 ? "md:pr-0 md:border-r-0" : "",
              tier.highlighted
                ? "md:bg-surface md:py-16 md:border-l md:-mx-px relative"
                : "",
            ].join(" ")}
          >
            <div className="font-mono text-[0.75rem] md:text-[0.8125rem] tracking-[0.12em] uppercase text-fg-muted mb-4 md:mb-6">
              {tier.name}
            </div>
            <div className="font-display text-[2.5rem] md:text-[3rem] tracking-[-0.03em] leading-none mb-2">
              <span className="text-[1.25rem] md:text-[1.5rem] text-accent align-top mr-1 leading-[1.5]">
                $
              </span>
              {tier.price}
            </div>
            <p className="text-fg-muted text-[0.9375rem] mb-6 md:mb-8 md:min-h-12">
              {tier.tagline}
            </p>
            <ul className="list-none mb-6 md:mb-8">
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
            <Link href="#book" className="btn-text">
              Start here →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
