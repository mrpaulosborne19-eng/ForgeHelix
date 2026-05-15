import Link from "next/link";

export function MobileCTA() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[60] backdrop-blur-md border-t border-border md:hidden bg-bg/97"
      style={{
        padding: "12px 16px calc(12px + env(safe-area-inset-bottom))",
      }}
    >
      <Link
        href="#contact"
        className="btn-primary w-full justify-center"
        style={{ padding: "16px" }}
      >
        Book a discovery call <span className="arrow">→</span>
      </Link>
    </div>
  );
}
