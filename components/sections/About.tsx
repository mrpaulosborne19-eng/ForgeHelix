export function About() {
  return (
    <section id="about" className="py-22 px-5 md:py-40 md:px-8 bg-surface">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 md:gap-24">
        <div className="reveal">
          <div className="meta-label">06 / About</div>
        </div>
        <div className="reveal">
          <p
            className="font-display tracking-[-0.02em] leading-[1.3]"
            style={{ fontSize: "clamp(1.375rem, 3vw, 2.25rem)" }}
          >
            We started ForgedHelix because the agencies that make websites look
            great won&apos;t quote less than $15,000 — and the people who quote
            less than $15,000 can&apos;t make websites look great.{" "}
            <em className="italic text-accent">
              We split the difference, on purpose.
            </em>
          </p>
          <p className="font-mono text-[0.75rem] md:text-[0.8125rem] tracking-[0.1em] uppercase text-fg-muted mt-6 md:mt-8">
            — The team at ForgedHelix
          </p>
        </div>
      </div>
    </section>
  );
}
