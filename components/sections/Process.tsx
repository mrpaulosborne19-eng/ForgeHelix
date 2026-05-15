import { processSteps } from "@/content/site";

export function Process() {
  return (
    <section className="py-40 px-8 border-t border-border">
      <div className="max-w-[1100px] mx-auto mb-24">
        <div className="reveal mb-6">
          <span className="eyebrow">04 / Process</span>
        </div>
        <h2 className="reveal h2 max-w-[720px]">
          Four weeks, four steps,
          <br />
          one site that earns its keep.
        </h2>
      </div>

      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        {processSteps.map((step) => (
          <div key={step.name} className="reveal pt-6 border-t border-fg">
            <div className="font-mono text-[0.8125rem] tracking-[0.12em] text-fg-muted mb-6">
              {step.week}
            </div>
            <h3 className="font-display text-[1.5rem] tracking-[-0.02em] mb-3 leading-[1.15]">
              {step.name}
            </h3>
            <p className="text-[0.9375rem] text-fg-muted leading-[1.6]">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
