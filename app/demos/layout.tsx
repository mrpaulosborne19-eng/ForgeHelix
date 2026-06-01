import Link from "next/link";

export default function DemosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between gap-4 px-5 py-2.5 text-[0.6875rem] tracking-[0.14em] uppercase"
        style={{
          fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
          background: "#0a0907",
          color: "#f0ece4",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-2 hover:opacity-70 transition-opacity"
        >
          <span aria-hidden>←</span>
          <span>ForgedHelix</span>
        </Link>
        <span style={{ color: "rgba(240,236,228,0.55)" }}>
          Concept · not a live site
        </span>
      </div>
      <main style={{ paddingTop: "38px" }}>{children}</main>
    </>
  );
}
