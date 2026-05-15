import { services } from "@/content/site";

export function Services() {
  return (
    <section id="services" className="py-40 px-8">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-8 md:gap-16 mb-24">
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
            className={`reveal grid grid-cols-[60px_1fr] md:grid-cols-[80px_1fr_1fr] gap-8 md:gap-16 py-12 border-b border-border ${i === 0 ? "border-t" : ""} group`}
          >
            <div className="font-mono text-[0.8125rem] tracking-[0.12em] text-fg-muted pt-2">
              {service.number}
            </div>
            <div>
              <h3 className="font-display text-[2rem] tracking-[-0.02em] leading-[1.1] group-hover:text-accent transition-colors">
                {service.title}
              </h3>
            </div>
            <p className="text-fg-muted text-base leading-[1.65] md:col-start-3">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
