import Link from "next/link";
import type { Metadata } from "next";
import { getDemo } from "@/content/demos";

const demo = getDemo("cedar-grove-tree")!;
const { palette: p, fonts: f } = demo;

export const metadata: Metadata = {
  title: `${demo.business} — ${demo.location}`,
  description: demo.tagline,
};

const displayFont = `var(${f.display}), Arial Black, sans-serif`;
const bodyFont = `var(${f.body}), -apple-system, sans-serif`;

export default function CedarGroveTreeDemo() {
  return (
    <div
      style={{
        background: p.bg,
        color: p.fg,
        fontFamily: bodyFont,
        minHeight: "100vh",
      }}
    >
      {/* Emergency strip */}
      <div
        style={{
          background: p.accent,
          color: "#1F1F1F",
          padding: "10px 32px",
          fontSize: "0.8125rem",
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        24/7 storm response · 90-minute average arrival in Bend ·{" "}
        <a
          href={`tel:${demo.contact.phone}`}
          style={{ textDecoration: "underline", color: "#1F1F1F" }}
        >
          {demo.contact.phone}
        </a>
      </div>

      {/* Nav */}
      <header
        style={{
          background: p.surface,
          color: p.bg,
          padding: "20px 32px",
          borderBottom: `4px solid ${p.accent}`,
        }}
      >
        <div
          className="mx-auto flex items-center justify-between gap-8"
          style={{ maxWidth: "1280px" }}
        >
          <div
            className="reveal"
            style={{
              fontFamily: displayFont,
              fontSize: "1.5rem",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              lineHeight: 1,
            }}
          >
            Cedar Grove
            <span style={{ color: p.accent }}> Tree</span>
          </div>
          <nav
            className="hidden md:flex items-center gap-8"
            style={{
              fontSize: "0.8125rem",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <a href="#services" style={{ color: p.bg }}>Services</a>
            <a href="#why" style={{ color: p.bg }}>Why us</a>
            <a href="#area" style={{ color: p.bg }}>Service area</a>
            <a
              href={`tel:${demo.contact.phone}`}
              style={{
                background: p.accent,
                color: "#1F1F1F",
                padding: "11px 20px",
                fontWeight: 700,
                letterSpacing: "0.04em",
              }}
            >
              Call now
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section style={{ padding: "100px 32px 120px", position: "relative" }}>
        <div className="mx-auto" style={{ maxWidth: "1280px" }}>
          <div
            className="reveal"
            style={{
              fontSize: "0.8125rem",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: p.accent,
              marginBottom: "32px",
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <span
              style={{
                width: "44px",
                height: "3px",
                background: p.accent,
              }}
            />
            Family-owned · Bend, Oregon · Since 2003
          </div>
          <h1
            className="reveal"
            style={{
              fontFamily: displayFont,
              fontSize: "clamp(3.25rem, 9vw, 8rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              marginBottom: "40px",
              maxWidth: "1100px",
            }}
          >
            Heavy trees.
            <br />
            Tight properties.
            <br />
            <span style={{ color: p.accent }}>Done before lunch.</span>
          </h1>
          <p
            className="reveal"
            style={{
              fontSize: "1.1875rem",
              lineHeight: 1.55,
              color: p.muted,
              fontWeight: 500,
              maxWidth: "640px",
              marginBottom: "48px",
            }}
          >
            Twenty-one years dropping ponderosa, juniper, and fir on lots most
            crews won&apos;t touch. Crane work, climber work, and the cleanup
            you&apos;d expect from people who actually live here.
          </p>
          <div className="reveal flex gap-3 flex-wrap items-stretch">
            <a
              href={`tel:${demo.contact.phone}`}
              style={{
                background: p.accent,
                color: "#1F1F1F",
                padding: "20px 32px",
                fontWeight: 700,
                fontSize: "1rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <span aria-hidden style={{ fontSize: "1.25rem" }}>☎</span>
              {demo.contact.phone}
            </a>
            <a
              href="#quote"
              style={{
                background: "transparent",
                border: `2px solid ${p.fg}`,
                color: p.fg,
                padding: "18px 30px",
                fontWeight: 700,
                fontSize: "1rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Get a free quote
            </a>
          </div>
        </div>
      </section>

      {/* Crew-at-work establishing band */}
      <section style={{ padding: "0" }}>
        <div
          className="reveal"
          style={{
            position: "relative",
            aspectRatio: "21 / 8",
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/demos/cedar-grove-tree/crew-removal.jpg"
            alt="Cedar Grove crew during a residential tree removal — climber working aloft, ground crew feeding the chipper"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: "saturate(0.85) contrast(1.05)",
            }}
          />
        </div>
      </section>

      {/* Trust band */}
      <section
        style={{
          background: p.surface,
          color: p.bg,
          padding: "80px 32px",
        }}
      >
        <div
          className="mx-auto grid grid-cols-2 md:grid-cols-3 gap-12"
          style={{ maxWidth: "1280px" }}
        >
          {demo.trust.map((row) => (
            <div key={row.label} className="reveal">
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  lineHeight: 1,
                  color: p.accent,
                  marginBottom: "12px",
                  letterSpacing: "-0.01em",
                }}
              >
                {row.value}
              </div>
              <div
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: `${p.bg}99`,
                }}
              >
                {row.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" style={{ padding: "120px 32px" }}>
        <div className="mx-auto" style={{ maxWidth: "1280px" }}>
          <div
            className="reveal"
            style={{
              fontSize: "0.8125rem",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: p.accent,
              marginBottom: "24px",
            }}
          >
            / What we do
          </div>
          <h2
            className="reveal"
            style={{
              fontFamily: displayFont,
              fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              marginBottom: "80px",
              maxWidth: "900px",
            }}
          >
            Five services.
            <br />
            <span style={{ color: p.accent }}>No upsells.</span>
          </h2>
          <div>
            {demo.services.map((service, i) => (
              <article
                key={service.name}
                className="reveal"
                style={{
                  display: "grid",
                  gridTemplateColumns: "60px 1fr",
                  gap: "24px",
                  padding: "36px 0",
                  borderTop: `2px solid ${p.fg}`,
                  borderBottom:
                    i === demo.services.length - 1
                      ? `2px solid ${p.fg}`
                      : "none",
                }}
              >
                <div
                  style={{
                    fontFamily: displayFont,
                    fontSize: "1.5rem",
                    color: p.accent,
                    letterSpacing: "0.02em",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16">
                  <h3
                    style={{
                      fontFamily: displayFont,
                      fontSize: "clamp(1.5rem, 2.6vw, 2rem)",
                      letterSpacing: "0.01em",
                      textTransform: "uppercase",
                      lineHeight: 1.05,
                    }}
                  >
                    {service.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "1rem",
                      lineHeight: 1.6,
                      color: p.muted,
                      fontWeight: 500,
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Image break */}
      <section
        style={{
          background: p.surface,
          padding: "0",
          position: "relative",
        }}
      >
        <div
          className="reveal"
          style={{
            position: "relative",
            aspectRatio: "21 / 9",
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/demos/cedar-grove-tree/stump-grinding.jpg"
            alt="Cedar Grove crew grinding a residential stump with a Vermeer SC30TX, two-person ground team finishing the cleanup"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: "saturate(0.8) contrast(1.05)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, transparent 40%, rgba(31,51,38,0.85) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "32px",
              right: "32px",
              bottom: "40px",
            }}
          >
            <div
              className="mx-auto"
              style={{ maxWidth: "1280px" }}
            >
              <p
                style={{
                  fontFamily: displayFont,
                  fontSize: "clamp(1.5rem, 3.5vw, 2.75rem)",
                  textTransform: "uppercase",
                  color: p.bg,
                  letterSpacing: "-0.01em",
                  lineHeight: 1.05,
                  maxWidth: "800px",
                }}
              >
                If it&apos;s leaning,
                <br />
                <span style={{ color: p.accent }}>call us tonight.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section id="why" style={{ padding: "120px 32px" }}>
        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-16"
          style={{ maxWidth: "1280px" }}
        >
          <div className="reveal">
            <div
              style={{
                fontSize: "0.8125rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: p.accent,
                marginBottom: "24px",
              }}
            >
              / Why Cedar Grove
            </div>
            <h2
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 1,
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
              }}
            >
              We&apos;ll show up,
              <br />
              <span style={{ color: p.accent }}>say the price,</span>
              <br />
              do the work.
            </h2>
          </div>
          <div className="reveal grid gap-8">
            {[
              {
                title: "On-site quote, on paper, same day.",
                body: "No back-and-forth emails. We walk the lot, write the number, leave it with you.",
              },
              {
                title: "Fully insured. CCB #198440.",
                body: "$2M general liability and full workers&apos; comp on every employee. Your insurer can verify in 30 seconds.",
              },
              {
                title: "Cleanup included — always.",
                body: "Logs hauled, chips raked, lawn intact. The yard looks better when we leave than when we got here.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  borderLeft: `4px solid ${p.accent}`,
                  paddingLeft: "20px",
                }}
              >
                <h3
                  style={{
                    fontFamily: displayFont,
                    fontSize: "1.25rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.01em",
                    marginBottom: "8px",
                    lineHeight: 1.1,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: "1rem",
                    color: p.muted,
                    lineHeight: 1.6,
                    fontWeight: 500,
                  }}
                  dangerouslySetInnerHTML={{ __html: item.body }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        style={{
          background: p.surface,
          color: p.bg,
          padding: "120px 32px",
        }}
      >
        <div className="mx-auto" style={{ maxWidth: "1280px" }}>
          <div
            className="reveal"
            style={{
              fontSize: "0.8125rem",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: p.accent,
              marginBottom: "48px",
            }}
          >
            / What folks say
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {demo.testimonials.map((t) => (
              <figure
                key={t.name}
                className="reveal"
                style={{ margin: 0 }}
              >
                <blockquote
                  style={{
                    fontFamily: displayFont,
                    fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)",
                    lineHeight: 1.25,
                    letterSpacing: "0.005em",
                    textTransform: "uppercase",
                    margin: 0,
                    marginBottom: "24px",
                    color: p.bg,
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption
                  style={{
                    fontSize: "0.8125rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: `${p.bg}99`,
                  }}
                >
                  — {t.name} · {t.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Aloft band — last visual before the quote CTA */}
      <section style={{ padding: "0", background: p.bg }}>
        <div
          className="reveal"
          style={{
            position: "relative",
            aspectRatio: "21 / 8",
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/demos/cedar-grove-tree/climber.jpg"
            alt="Cedar Grove climber harnessed into a canopy, mid-cut on a deadwood branch — chipper visible below"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: "saturate(0.85) contrast(1.05)",
            }}
          />
        </div>
      </section>

      {/* Service area / Quote CTA */}
      <section
        id="area"
        style={{
          padding: "140px 32px",
          background: p.accent,
          color: "#1F1F1F",
        }}
      >
        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-16 items-end"
          style={{ maxWidth: "1280px" }}
        >
          <div className="reveal">
            <div
              style={{
                fontSize: "0.8125rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                marginBottom: "32px",
                opacity: 0.65,
              }}
            >
              / Service area
            </div>
            <h2
              id="quote"
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                lineHeight: 0.95,
                textTransform: "uppercase",
                letterSpacing: "-0.02em",
                marginBottom: "32px",
              }}
            >
              Bend, Redmond,
              <br />
              Sisters, Tumalo,
              <br />
              and most of
              <br />
              Deschutes County.
            </h2>
            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: 1.55,
                maxWidth: "560px",
                fontWeight: 500,
              }}
            >
              Outside that radius and the tree&apos;s on the ground? Call
              anyway. We&apos;ll either come or tell you who to call —
              honestly.
            </p>
          </div>
          <div
            className="reveal"
            style={{
              background: "#1F1F1F",
              color: p.bg,
              padding: "40px",
            }}
          >
            <div
              style={{
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                marginBottom: "16px",
                color: p.accent,
              }}
            >
              Free quote, today
            </div>
            <div
              style={{
                fontFamily: displayFont,
                fontSize: "2.5rem",
                letterSpacing: "-0.01em",
                lineHeight: 1,
                marginBottom: "24px",
              }}
            >
              <a
                href={`tel:${demo.contact.phone}`}
                style={{ color: p.bg, textDecoration: "none" }}
              >
                {demo.contact.phone}
              </a>
            </div>
            <div
              style={{
                fontSize: "0.9375rem",
                lineHeight: 1.6,
                color: `${p.bg}b3`,
                marginBottom: "24px",
              }}
            >
              {demo.contact.hours}
            </div>
            <a
              href={`mailto:${demo.contact.email}`}
              style={{
                display: "inline-block",
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: p.accent,
                borderBottom: `2px solid ${p.accent}`,
                paddingBottom: "2px",
              }}
            >
              {demo.contact.email}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: p.surface,
          color: `${p.bg}99`,
          padding: "32px",
        }}
      >
        <div
          className="mx-auto flex flex-col md:flex-row gap-3 md:items-center justify-between"
          style={{ maxWidth: "1280px" }}
        >
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            © {new Date().getFullYear()} Cedar Grove Tree Service · {demo.contact.address}
          </div>
          <Link
            href="/"
            style={{
              fontSize: "0.75rem",
              fontWeight: 500,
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
