import { faqs } from "@/content/site";

export function FAQ() {
  return (
    <section className="py-40 px-8">
      <div className="max-w-[1100px] mx-auto mb-16">
        <div className="reveal mb-6">
          <span className="eyebrow">06 / Questions</span>
        </div>
        <h2 className="reveal h2">The answers we give before you ask.</h2>
      </div>

      <div className="max-w-[1100px] mx-auto">
        {faqs.map((item, i) => (
          <details
            key={item.q}
            className={`faq-item reveal border-t border-border ${i === faqs.length - 1 ? "border-b" : ""}`}
          >
            <summary className="cursor-pointer py-7 font-display text-[1.375rem] tracking-[-0.02em] flex justify-between items-center gap-6 leading-[1.2] list-none">
              <span>{item.q}</span>
              <span className="faq-icon flex-shrink-0" aria-hidden />
            </summary>
            <div className="pb-7 text-fg-muted text-base leading-[1.65] max-w-[720px]">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
