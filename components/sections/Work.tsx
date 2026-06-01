import Link from "next/link";
import { demos, type Demo } from "@/content/demos";

function ConceptCard({ demo, i }: { demo: Demo; i: number }) {
  return (
    <Link
      href={`/demos/${demo.slug}`}
      aria-label={`Open ${demo.business} concept site`}
      className="reveal concept-card"
    >
      <div
        className="concept-preview-frame"
        style={{
          position: "relative",
          aspectRatio: "5 / 6",
          overflow: "hidden",
          background: demo.palette.surface,
          borderBottom:
            "1px solid color-mix(in srgb, currentColor 12%, transparent)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="concept-preview-img"
          src={demo.thumbnail}
          alt={`${demo.business} — first photo from the concept site`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            filter: "saturate(0.92) contrast(1.04)",
          }}
        />
        <span className="concept-preview-img-overlay" aria-hidden />
        <span
          aria-hidden
          style={{
            position: "absolute",
            right: "12px",
            bottom: "12px",
            fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
            fontSize: "0.5625rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#FFFFFF",
            background: "rgba(0,0,0,0.45)",
            padding: "4px 8px",
            backdropFilter: "blur(4px)",
          }}
        >
          CONCEPT · {String(i + 1).padStart(2, "0")}/03
        </span>
      </div>
      <div className="concept-body">
        <div className="concept-cat">{demo.industry}</div>
        <h3 className="concept-name">{demo.business}</h3>
        <p className="concept-desc">{demo.summary}</p>
        <span className="concept-link">
          See the concept <span className="arrow">→</span>
        </span>
      </div>
    </Link>
  );
}

export function Work() {
  return (
    <section
      id="work"
      className="py-22 px-5 md:py-40 md:px-8 border-t border-border"
    >
      <div className="max-w-[1100px] mx-auto mb-12 md:mb-24 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-4 md:gap-16 md:items-end">
        <div className="reveal">
          <span className="eyebrow">05 / Concept work</span>
        </div>
        <div className="reveal">
          <h2 className="h2">
            No live clients yet — so we built three.{" "}
            <em className="italic text-accent">Click through.</em>
          </h2>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        {demos.map((demo, i) => (
          <ConceptCard key={demo.slug} demo={demo} i={i} />
        ))}
      </div>

      <p className="reveal max-w-[1280px] mx-auto mt-8 md:mt-12 text-center">
        <span className="meta-label">
          Concepts, not case studies — speculative builds, not live clients.
        </span>
      </p>
    </section>
  );
}
