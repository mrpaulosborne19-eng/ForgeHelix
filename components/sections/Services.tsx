import { services } from "@/content/site";

export function Services() {
  return (
    <section id="services" className="py-22 px-5 md:py-40 md:px-8">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-4 md:gap-16 mb-12 md:mb-24">
        <div className="reveal">
          <span className="eyebrow">02 / Services</span>
        </div>
        <div className="reveal">
          <h2 className="h2">
            Three things, done well — not twenty things, done passably.
          </h2>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto">
        {services.map((service, i) => (
          <article
            key={service.number}
            className={`reveal svc-row grid grid-cols-[44px_1fr] md:grid-cols-[80px_1fr_1fr] gap-5 md:gap-16 py-8 md:py-12 border-b border-border ${i === 0 ? "border-t" : ""} group`}
          >
            <div className="font-mono text-[0.8125rem] tracking-[0.12em] text-accent pt-2">
              {service.number}
            </div>
            <h3 className="font-display text-[1.625rem] md:text-[2rem] tracking-[-0.02em] leading-[1.1] group-hover:text-accent transition-colors">
              {service.title}
            </h3>
            <p className="col-start-2 md:col-start-3 text-fg-muted text-[0.9375rem] md:text-base leading-[1.6] md:leading-[1.65] mt-2 md:mt-0">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
