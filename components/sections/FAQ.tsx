import { faqs } from "@/content/site";

export function FAQ() {
  return (
    <section id="faq" className="py-22 px-5 md:py-40 md:px-8">
      <div className="max-w-[1100px] mx-auto mb-10 md:mb-16">
        <div className="reveal mb-6">
          <span className="eyebrow">07 / Questions</span>
        </div>
        <h2 className="reveal h2">The answers we give before you ask.</h2>
      </div>

      <div className="max-w-[1100px] mx-auto">
        {faqs.map((item, i) => (
          <details
            key={item.q}
            className={`faq-item reveal border-t border-border ${i === faqs.length - 1 ? "border-b" : ""}`}
          >
            <summary className="cursor-pointer py-[22px] md:py-7 font-display text-[1.125rem] md:text-[1.375rem] tracking-[-0.02em] flex justify-between items-center gap-5 md:gap-6 leading-[1.25] md:leading-[1.2] list-none min-h-12">
              <span>{item.q}</span>
              <span className="faq-icon flex-shrink-0" aria-hidden />
            </summary>
            <div className="pb-[22px] md:pb-7 text-fg-muted text-[0.9375rem] md:text-base leading-[1.6] md:leading-[1.65] max-w-[720px]">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
