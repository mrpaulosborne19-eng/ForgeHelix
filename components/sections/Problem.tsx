export function Problem() {
  return (
    <section className="border-t border-b border-border py-14 px-5 md:py-20 md:px-8">
      <div className="max-w-[980px] mx-auto">
        <h2
          className="reveal"
          style={{
            fontSize: "clamp(1.375rem, 2.8vw, 2.25rem)",
            lineHeight: 1.25,
            letterSpacing: "-0.02em",
          }}
        >
          Most contractor sites look like they were built in 2009.{" "}
          <span className="text-fg-muted">
            Most agency quotes look like a down payment on a truck.
          </span>{" "}
          We sit in the middle on purpose.
        </h2>
      </div>
    </section>
  );
}
