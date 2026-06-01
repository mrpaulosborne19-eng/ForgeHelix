import Link from "next/link";
import type { Metadata } from "next";
import { getDemo } from "@/content/demos";

const demo = getDemo("peak-ridge-roofing")!;
const { palette: p, fonts: f } = demo;

export const metadata: Metadata = {
  title: `${demo.business} — ${demo.location}`,
  description: demo.tagline,
};

const displayFont = `var(${f.display}), Impact, sans-serif`;
const bodyFont = `var(${f.body}), -apple-system, sans-serif`;

export default function PeakRidgeRoofingDemo() {
  return (
    <div
      style={{
        background: p.bg,
        color: p.fg,
        fontFamily: bodyFont,
        minHeight: "100vh",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          background: p.fg,
          color: p.bg,
          padding: "10px 32px",
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
        }}
      >
        <div
          className="mx-auto flex flex-wrap items-center justify-between gap-4"
          style={{ maxWidth: "1280px" }}
        >
          <div>
            GAF Master Elite® · Licensed & Insured · CO License #RC-49002
          </div>
          <a
            href={`tel:${demo.contact.phone}`}
            style={{ color: p.bg, fontWeight: 500 }}
          >
            ☎ {demo.contact.phone} · 24/7 storm line
          </a>
        </div>
      </div>

      {/* Nav */}
      <header
        style={{
          padding: "22px 32px",
          borderBottom: `1px solid ${p.fg}1f`,
          background: p.bg,
        }}
      >
        <div
          className="mx-auto flex items-center justify-between gap-8"
          style={{ maxWidth: "1280px" }}
        >
          <div
            className="reveal flex items-center gap-3"
            style={{
              fontFamily: displayFont,
              fontSize: "1.75rem",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              lineHeight: 1,
            }}
          >
            <span
              aria-hidden
              style={{
                width: "14px",
                height: "26px",
                background: p.accent,
                display: "inline-block",
              }}
            />
            Peak Ridge
            <span style={{ color: p.muted }}>· Roofing</span>
          </div>
          <nav
            className="hidden md:flex items-center gap-8"
            style={{
              fontSize: "0.875rem",
              letterSpacing: "0.04em",
            }}
          >
            <a href="#services" style={{ color: p.fg }}>Services</a>
            <a href="#claims" style={{ color: p.fg }}>Insurance claims</a>
            <a href="#why" style={{ color: p.fg }}>Why Peak Ridge</a>
            <a href="#contact" style={{ color: p.fg }}>Contact</a>
            <a
              href="#quote"
              style={{
                background: p.accent,
                color: "#FFFFFF",
                padding: "12px 22px",
                fontWeight: 500,
                fontSize: "0.875rem",
                letterSpacing: "0.04em",
              }}
            >
              Free Inspection
            </a>
          </nav>
        </div>
      </header>

      {/* Hero — photo fixed-attachment background */}
      <section
        style={{
          position: "relative",
          padding: "120px 32px 100px",
          minHeight: "85vh",
          backgroundImage: "url('/demos/peak-ridge-roofing/hero.jpg')",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          overflow: "hidden",
        }}
      >
        {/* Dark scrim — keeps text legible across the photo */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(15,22,33,0.62) 0%, rgba(15,22,33,0.38) 45%, rgba(15,22,33,0.72) 100%)",
            pointerEvents: "none",
          }}
        />
        <div
          className="relative mx-auto grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-16 lg:gap-24 items-end"
          style={{ maxWidth: "1280px", zIndex: 1 }}
        >
          <div>
            <div
              className="reveal flex items-center gap-3 mb-8"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: p.accent,
                fontWeight: 500,
              }}
            >
              <span
                aria-hidden
                style={{
                  width: "32px",
                  height: "2px",
                  background: p.accent,
                }}
              />
              Denver · Front Range · Since 2009
            </div>
            <h1
              className="reveal"
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(3.25rem, 8.5vw, 7.5rem)",
                lineHeight: 0.92,
                letterSpacing: "0.005em",
                textTransform: "uppercase",
                marginBottom: "36px",
                color: "#FFFFFF",
              }}
            >
              Roofs that outlast
              <br />
              the <span style={{ color: p.accent }}>next hailstorm</span> —
              <br />
              and the one after.
            </h1>
            <p
              className="reveal"
              style={{
                fontSize: "1.1875rem",
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.85)",
                maxWidth: "580px",
                marginBottom: "44px",
              }}
            >
              Storm repair, full replacement, and insurance-claim help across
              the Denver metro. We meet your adjuster on the roof, document
              what they miss, and leave you a roof that&apos;s ready for the
              next May.
            </p>
            <div className="reveal flex gap-3 flex-wrap">
              <a
                href="#quote"
                style={{
                  background: p.accent,
                  color: "#FFFFFF",
                  padding: "18px 30px",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  letterSpacing: "0.04em",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                Schedule a free inspection
                <span aria-hidden>→</span>
              </a>
              <a
                href={`tel:${demo.contact.phone}`}
                style={{
                  border: "1px solid #FFFFFF",
                  color: "#FFFFFF",
                  padding: "17px 29px",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  letterSpacing: "0.04em",
                }}
              >
                {demo.contact.phone}
              </a>
            </div>
          </div>

          <aside
            className="reveal"
            style={{
              borderTop: `3px solid ${p.accent}`,
              background: p.surface,
              padding: "32px",
            }}
          >
            <div
              style={{
                fontSize: "0.6875rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: p.muted,
                fontWeight: 500,
                marginBottom: "18px",
              }}
            >
              By the numbers
            </div>
            {demo.trust.map((row, i) => (
              <div
                key={row.label}
                style={{
                  padding: "18px 0",
                  borderTop:
                    i > 0 ? `1px solid ${p.fg}1a` : "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: p.muted,
                    letterSpacing: "0.02em",
                  }}
                >
                  {row.label}
                </div>
                <div
                  style={{
                    fontFamily: displayFont,
                    fontSize: "1.5rem",
                    letterSpacing: "0.03em",
                    textTransform: "uppercase",
                    color: p.fg,
                    textAlign: "right",
                  }}
                >
                  {row.value}
                </div>
              </div>
            ))}
          </aside>
        </div>

      </section>

      {/* Wide photo band — finished home, scrolls normally (below the fixed hero) */}
      <section style={{ padding: "80px 32px 0" }}>
        <div
          className="reveal mx-auto"
          style={{
            maxWidth: "1280px",
            aspectRatio: "21 / 8",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/demos/peak-ridge-roofing/finished-home.jpg"
            alt="A recently completed Peak Ridge roof — dark architectural shingles on a stone-and-stucco two-story home"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: "saturate(0.95) contrast(1.05)",
            }}
          />
        </div>
      </section>

      {/* Services */}
      <section id="services" style={{ padding: "140px 32px" }}>
        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-12 md:gap-20 mb-16"
          style={{ maxWidth: "1280px" }}
        >
          <div className="reveal">
            <div
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: p.accent,
                fontWeight: 500,
                marginBottom: "20px",
              }}
            >
              01 — Services
            </div>
            <h2
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
                lineHeight: 1,
                letterSpacing: "0.01em",
                textTransform: "uppercase",
              }}
            >
              Five things,
              <br />
              done <span style={{ color: p.accent }}>right</span>.
            </h2>
          </div>
          <p
            className="reveal"
            style={{
              fontSize: "1.0625rem",
              lineHeight: 1.65,
              color: p.muted,
              alignSelf: "end",
            }}
          >
            Residential focus, asphalt and metal specialists, full crews of six.
            We don&apos;t chase commercial work and we don&apos;t subcontract
            crews — the people on your roof are on our payroll.
          </p>
        </div>

        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-px"
          style={{
            maxWidth: "1280px",
            background: `${p.fg}1f`,
            border: `1px solid ${p.fg}1f`,
          }}
        >
          {demo.services.map((service, i) => (
            <article
              key={service.name}
              className="reveal"
              style={{
                background: p.bg,
                padding: "36px",
                display: "grid",
                gap: "12px",
                gridTemplateColumns: "auto 1fr",
              }}
            >
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: "1.5rem",
                  color: p.accent,
                  letterSpacing: "0.03em",
                  width: "48px",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: displayFont,
                    fontSize: "1.625rem",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                    lineHeight: 1.1,
                  }}
                >
                  {service.name}
                </h3>
                <p
                  style={{
                    fontSize: "0.9375rem",
                    lineHeight: 1.6,
                    color: p.muted,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </article>
          ))}
          {/* Filler block so the 5-service grid stays balanced on the right */}
          <div
            style={{
              background: p.fg,
              color: p.bg,
              padding: "36px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                letterSpacing: "0.01em",
                textTransform: "uppercase",
                lineHeight: 1.05,
              }}
            >
              Free inspection.
              <br />
              <span style={{ color: p.accent }}>Same week.</span>
            </div>
            <div>
              <a
                href="#quote"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: p.accent,
                  color: "#FFFFFF",
                  padding: "14px 22px",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Book it
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance claims */}
      <section
        id="claims"
        style={{
          background: p.fg,
          color: p.bg,
          padding: "140px 32px",
        }}
      >
        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-16 md:gap-24"
          style={{ maxWidth: "1280px" }}
        >
          <div className="reveal">
            <div
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: p.accent,
                fontWeight: 500,
                marginBottom: "24px",
              }}
            >
              02 — Insurance claims
            </div>
            <h2
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)",
                lineHeight: 0.95,
                letterSpacing: "0.005em",
                textTransform: "uppercase",
                marginBottom: "32px",
                color: p.bg,
              }}
            >
              Hail claim?
              <br />
              <span style={{ color: p.accent }}>
                We&apos;ve done this
                <br />
                ten thousand times.
              </span>
            </h2>
            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: 1.65,
                color: `${p.bg}b3`,
                marginBottom: "32px",
                maxWidth: "560px",
              }}
            >
              Most homeowners in the Front Range file one hail claim a decade.
              We file dozens a year. We&apos;ll meet your adjuster on the roof,
              photo every soft-metal hit and missing granule, and translate the
              scope so you understand exactly what your policy is paying for.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Free inspection", body: "Same week, fully documented." },
                { step: "02", title: "Adjuster meeting", body: "We&apos;re on the roof with them." },
                { step: "03", title: "Build & invoice", body: "Direct billed to your carrier." },
              ].map((s) => (
                <div key={s.step}>
                  <div
                    style={{
                      fontFamily: displayFont,
                      fontSize: "1.5rem",
                      letterSpacing: "0.04em",
                      color: p.accent,
                      marginBottom: "10px",
                    }}
                  >
                    {s.step}
                  </div>
                  <div
                    style={{
                      fontWeight: 500,
                      fontSize: "1rem",
                      marginBottom: "6px",
                      color: p.bg,
                    }}
                  >
                    {s.title}
                  </div>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: `${p.bg}99`,
                      lineHeight: 1.55,
                    }}
                    dangerouslySetInnerHTML={{ __html: s.body }}
                  />
                </div>
              ))}
            </div>
          </div>
          <aside
            className="reveal"
            style={{ alignSelf: "end" }}
          >
            <div
              style={{
                aspectRatio: "4 / 5",
                overflow: "hidden",
                border: `1px solid ${p.bg}1f`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/demos/peak-ridge-roofing/crew.jpg"
                alt="Peak Ridge crew installing CertainTeed Landmark shingles on a residential roof"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  filter: "saturate(0.9)",
                }}
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Why */}
      <section id="why" style={{ padding: "140px 32px" }}>
        <div
          className="mx-auto"
          style={{ maxWidth: "1280px" }}
        >
          <div
            className="reveal grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-12 md:gap-20 mb-16"
          >
            <div>
              <div
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: p.accent,
                  fontWeight: 500,
                  marginBottom: "20px",
                }}
              >
                03 — Why Peak Ridge
              </div>
              <h2
                style={{
                  fontFamily: displayFont,
                  fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
                  lineHeight: 1,
                  letterSpacing: "0.01em",
                  textTransform: "uppercase",
                }}
              >
                The work
                <br />
                is the proof.
              </h2>
            </div>
            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: 1.65,
                color: p.muted,
                alignSelf: "end",
              }}
            >
              We&apos;re manufacturer-certified by GAF as a Master Elite®
              contractor — fewer than 2% of US roofers qualify. That means
              every install we do can carry GAF&apos;s 50-year material warranty
              backed by ours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px"
            style={{
              background: `${p.fg}14`,
              border: `1px solid ${p.fg}14`,
            }}
          >
            {demo.testimonials.map((t) => (
              <figure
                key={t.name}
                className="reveal"
                style={{
                  background: p.bg,
                  padding: "40px",
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  aria-hidden
                  style={{
                    fontFamily: displayFont,
                    fontSize: "2.5rem",
                    color: p.accent,
                    lineHeight: 0.7,
                  }}
                >
                  &ldquo;
                </div>
                <blockquote
                  style={{
                    fontSize: "1.0625rem",
                    lineHeight: 1.55,
                    margin: 0,
                    color: p.fg,
                  }}
                >
                  {t.quote}
                </blockquote>
                <figcaption
                  style={{
                    fontSize: "0.75rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: p.muted,
                    fontWeight: 500,
                    marginTop: "auto",
                  }}
                >
                  {t.name} · {t.role}
                </figcaption>
              </figure>
            ))}
            <div
              style={{
                background: p.accent,
                color: "#FFFFFF",
                padding: "40px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: displayFont,
                    fontSize: "2.5rem",
                    letterSpacing: "0.02em",
                    lineHeight: 0.95,
                    textTransform: "uppercase",
                  }}
                >
                  Read 200+ reviews
                </div>
              </div>
              <div
                style={{
                  fontSize: "0.875rem",
                  letterSpacing: "0.04em",
                }}
              >
                <span style={{ opacity: 0.8 }}>Google · 4.9 ★ · BBB A+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Quote */}
      <section
        id="contact"
        style={{
          background: p.surface,
          padding: "140px 32px",
        }}
      >
        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-16 md:gap-24"
          style={{ maxWidth: "1280px" }}
        >
          <div className="reveal">
            <div
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: p.accent,
                fontWeight: 500,
                marginBottom: "24px",
              }}
            >
              04 — Get a quote
            </div>
            <h2
              id="quote"
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)",
                lineHeight: 0.95,
                letterSpacing: "0.005em",
                textTransform: "uppercase",
                marginBottom: "32px",
              }}
            >
              Free inspection.
              <br />
              <span style={{ color: p.accent }}>No obligation.</span>
              <br />
              Booked this week.
            </h2>
            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: 1.65,
                color: p.muted,
                marginBottom: "40px",
                maxWidth: "520px",
              }}
            >
              Call, text, or email. We&apos;ll be on your roof inside seven
              days — sooner if there&apos;s active leaking.
            </p>
            <div
              style={{
                display: "grid",
                gap: "20px",
                gridTemplateColumns: "auto 1fr",
                rowGap: "16px",
                alignItems: "baseline",
                maxWidth: "560px",
              }}
            >
              <div
                style={{
                  fontSize: "0.6875rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: p.muted,
                  fontWeight: 500,
                }}
              >
                Phone
              </div>
              <a
                href={`tel:${demo.contact.phone}`}
                style={{
                  fontFamily: displayFont,
                  fontSize: "1.75rem",
                  letterSpacing: "0.02em",
                  color: p.fg,
                }}
              >
                {demo.contact.phone}
              </a>
              <div
                style={{
                  fontSize: "0.6875rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: p.muted,
                  fontWeight: 500,
                }}
              >
                Email
              </div>
              <a
                href={`mailto:${demo.contact.email}`}
                style={{
                  fontSize: "1rem",
                  color: p.fg,
                  borderBottom: `1px solid ${p.accent}`,
                  paddingBottom: "2px",
                  justifySelf: "start",
                }}
              >
                {demo.contact.email}
              </a>
              <div
                style={{
                  fontSize: "0.6875rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: p.muted,
                  fontWeight: 500,
                }}
              >
                Office
              </div>
              <div style={{ fontSize: "1rem", color: p.fg }}>
                {demo.contact.address}
              </div>
              <div
                style={{
                  fontSize: "0.6875rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: p.muted,
                  fontWeight: 500,
                }}
              >
                Hours
              </div>
              <div style={{ fontSize: "1rem", color: p.fg }}>
                {demo.contact.hours}
              </div>
            </div>
          </div>

          {/* Quote form (visual only) */}
          <form
            className="reveal"
            action="#contact"
            style={{
              background: p.bg,
              padding: "32px",
              border: `1px solid ${p.fg}1f`,
              display: "grid",
              gap: "18px",
              alignContent: "start",
            }}
          >
            <div
              style={{
                fontSize: "0.6875rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: p.accent,
                fontWeight: 500,
              }}
            >
              Request inspection
            </div>
            <Field label="Name" placeholder="Your name" p={p} />
            <Field label="Phone" placeholder="Best number to reach you" p={p} />
            <Field label="Address" placeholder="Property address" p={p} />
            <Field
              label="What&apos;s going on?"
              placeholder="Storm damage, leak, age, etc."
              textarea
              p={p}
            />
            <button
              type="button"
              style={{
                marginTop: "8px",
                background: p.accent,
                color: "#FFFFFF",
                padding: "16px",
                border: 0,
                fontSize: "0.9375rem",
                fontWeight: 500,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Request free inspection
            </button>
            <p
              style={{
                fontSize: "0.75rem",
                color: p.muted,
                lineHeight: 1.5,
              }}
            >
              We&apos;ll call you back the same business day. No spam, no chasing.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: p.fg,
          color: `${p.bg}99`,
          padding: "40px 32px",
        }}
      >
        <div
          className="mx-auto flex flex-col md:flex-row gap-3 md:items-center justify-between"
          style={{ maxWidth: "1280px" }}
        >
          <div
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.08em",
            }}
          >
            © {new Date().getFullYear()} Peak Ridge Roofing · GAF Master Elite® ·
            CO RC-49002
          </div>
          <Link
            href="/"
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: p.accent,
            }}
          >
            Concept by ForgedHelix →
          </Link>
        </div>
      </footer>
    </div>
  );
}

function Field({
  label,
  placeholder,
  textarea,
  p,
}: {
  label: string;
  placeholder: string;
  textarea?: boolean;
  p: { fg: string; muted: string; bg: string; accent: string };
}) {
  const fieldStyle: React.CSSProperties = {
    background: "transparent",
    border: 0,
    borderBottom: `1px solid ${p.fg}33`,
    padding: "10px 0",
    fontSize: "1rem",
    color: p.fg,
    fontFamily: "inherit",
    outline: "none",
    width: "100%",
  };
  return (
    <label style={{ display: "grid", gap: "6px" }}>
      <span
        style={{
          fontSize: "0.6875rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: p.muted,
          fontWeight: 500,
        }}
        dangerouslySetInnerHTML={{ __html: label }}
      />
      {textarea ? (
        <textarea
          rows={3}
          placeholder={placeholder}
          style={fieldStyle}
        />
      ) : (
        <input type="text" placeholder={placeholder} style={fieldStyle} />
      )}
    </label>
  );
}
