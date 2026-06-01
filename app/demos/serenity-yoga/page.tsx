import Link from "next/link";
import type { Metadata } from "next";
import { getDemo } from "@/content/demos";

const demo = getDemo("serenity-yoga")!;

export const metadata: Metadata = {
  title: `${demo.business} — A studio practice in Asheville`,
  description:
    "Small-room vinyasa, yin, and restorative practice in West Asheville. Two-week intro from $39.",
};

const displayFont =
  'var(--font-cormorant), "Instrument Serif", Georgia, serif';
const bodyFont = "var(--font-dm-sans), system-ui, sans-serif";
const monoFont = "var(--font-geist-mono), ui-monospace, monospace";

// Design palette (mirrors content/demos.ts serenity-yoga + a few un-tokenised
// shades the design uses for hairlines and cream-section secondary text).
const C = {
  bg: "#0e0b08",
  bg2: "#15110d",
  surface: "#1c1611",
  cream: "#f4ede3",
  creamFg: "#1a1410",
  creamMute: "#3a2e22",
  creamMute2: "#7a6a55",
  fg2: "#c8b9a3",
  fg3: "#8a7d6d",
  accent: "#b98b4a",
  accentLift: "#d6b079",
  line: "rgba(244,237,227,0.12)",
  lineStrong: "rgba(244,237,227,0.22)",
  lineCream: "rgba(14,11,8,0.15)",
  lineCreamSoft: "rgba(14,11,8,0.08)",
};

const PRACTICES = [
  {
    no: "01 · HEATED",
    titleRoman: "Vinyasa ",
    titleItalic: "flow.",
    body:
      "Breath, heat, strength. 60–75 minutes of continuous movement, structured around a peak posture. Heated to 87°.",
    frequency: "5×/week",
    price: "$32 drop-in",
    img: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=900&q=80",
    alt: "Vinyasa practice in a heated room",
  },
  {
    no: "02 · CALM",
    titleRoman: "Yin & ",
    titleItalic: "release.",
    body:
      "Long holds, deep fascia work, no flow. The class your body asks for at the end of a hard week. Room kept at 78°.",
    frequency: "3×/week",
    price: "$28 drop-in",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&q=80",
    alt: "Yin yoga practitioner in long hold",
  },
  {
    no: "03 · DEEP",
    titleRoman: "Restorative & ",
    titleItalic: "breath.",
    body:
      "Bolster-and-blanket practice with guided pranayama. Closer to a nap with intention than a workout. By candlelight.",
    frequency: "2×/week",
    price: "$28 drop-in",
    img: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=900&q=80",
    alt: "Restorative yoga props on a quiet studio floor",
  },
];

const GUIDE_CREDS: { label: string; value: string }[] = [
  { label: "Specialties", value: "Vinyasa · Yin · Pre-natal" },
  { label: "Speaks", value: "English · Spanish · French" },
  { label: "Trained at", value: "KPJAYI Mysore · Pranavashya" },
  { label: "Outside the studio", value: "Trail runner · Mother of two" },
];

export default function SerenityYogaDemo() {
  return (
    <div
      style={{
        background: C.bg,
        color: C.cream,
        fontFamily: bodyFont,
        minHeight: "100vh",
      }}
    >
      {/* Studio nav (sticky under the FH return bar from layout.tsx) */}
      <nav
        className="sticky z-40 backdrop-blur-md"
        style={{
          top: "38px",
          background: "rgba(14,11,8,0.92)",
          borderBottom: `1px solid ${C.line}`,
        }}
      >
        <div className="mx-auto flex items-center justify-between gap-6 px-5 py-[18px] md:px-9 md:py-[22px]" style={{ maxWidth: "1280px" }}>
          <a
            href="#"
            className="flex items-baseline gap-2.5"
            aria-label={`${demo.business} home`}
            style={{
              fontFamily: displayFont,
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: "26px",
              letterSpacing: "0.04em",
              color: C.cream,
            }}
          >
            Serenity
            <small
              style={{
                fontFamily: monoFont,
                fontSize: "9px",
                letterSpacing: "0.32em",
                fontStyle: "normal",
                color: C.fg3,
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              YOGA CO.
            </small>
          </a>

          <div
            className="hidden lg:flex gap-9"
            style={{
              fontSize: "13px",
              letterSpacing: "0.04em",
              color: C.fg2,
            }}
          >
            <a href="#signature" className="transition-colors duration-300 hover:text-[#d6b079]">Practice</a>
            <a href="#practices" className="transition-colors duration-300 hover:text-[#d6b079]">Guides</a>
            <a href="#" className="transition-colors duration-300 hover:text-[#d6b079]">Schedule</a>
            <a href="#" className="transition-colors duration-300 hover:text-[#d6b079]">Membership</a>
            <a href="#" className="transition-colors duration-300 hover:text-[#d6b079]">Visit</a>
          </div>

          <a
            href="#"
            className="transition-colors duration-300 hover:bg-[#f4ede3] hover:text-[#0e0b08]"
            style={{
              padding: "10px 18px",
              border: `1px solid ${C.cream}`,
              color: C.cream,
              fontFamily: monoFont,
              fontSize: "12px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            Book a class
          </a>
        </div>
      </nav>

      {/* Hero — split, full-bleed */}
      <section
        className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]"
        style={{ minHeight: "88vh" }}
      >
        <div
          className="flex flex-col justify-between px-7 pt-16 pb-20 md:px-16 md:pt-24 md:pb-24"
          style={{
            background: C.cream,
            color: C.creamFg,
            gap: "48px",
          }}
        >
          <div>
            <div
              className="reveal flex items-center gap-3.5"
              style={{
                fontFamily: monoFont,
                fontSize: "11px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: C.creamMute2,
              }}
            >
              <span
                style={{
                  width: "36px",
                  height: "1px",
                  background: C.creamMute2,
                  flex: "none",
                }}
              />
              A neighborhood studio · West Asheville, NC
            </div>
            <h1
              className="reveal"
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(48px, 7vw, 96px)",
                lineHeight: 0.98,
                letterSpacing: "-0.02em",
                fontWeight: 400,
                color: "#0e0b08",
                marginTop: "40px",
              }}
            >
              Refined practice.{" "}
              <em
                style={{
                  fontStyle: "italic",
                  color: C.accent,
                  display: "block",
                }}
              >
                Steady returns.
              </em>
            </h1>
            <p
              className="reveal"
              style={{
                fontSize: "17px",
                lineHeight: 1.6,
                maxWidth: "480px",
                color: C.creamMute,
                marginTop: "28px",
              }}
            >
              Small-room vinyasa, yin, and restorative. Eight students to a
              class, no mirrors, no music you have to apologize for. A practice
              you&apos;ll keep for ten years, not ten weeks.
            </p>
            <div className="reveal flex flex-wrap" style={{ marginTop: "48px" }}>
              <a
                href="#"
                className="transition-colors duration-300 hover:bg-transparent hover:text-[#0e0b08]"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "18px 28px",
                  background: "#0e0b08",
                  color: C.cream,
                  fontFamily: monoFont,
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  border: "1px solid #0e0b08",
                  minWidth: "240px",
                  flex: "1 1 240px",
                }}
              >
                Begin a two-week intro
              </a>
              <a
                href="#"
                className="transition-colors duration-300 hover:bg-[#0e0b08] hover:text-[#f4ede3]"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "18px 28px",
                  background: "transparent",
                  color: "#0e0b08",
                  fontFamily: monoFont,
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  border: "1px solid #0e0b08",
                  minWidth: "200px",
                  flex: "1 1 200px",
                }}
              >
                View schedule
              </a>
            </div>
          </div>
          <div
            className="reveal flex flex-wrap gap-6"
            style={{
              fontFamily: monoFont,
              fontSize: "10px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: C.creamMute2,
            }}
          >
            <span>Est. 2017</span>
            <span>Eight to a class</span>
            <span>Two-week intro · $39</span>
          </div>
        </div>

        <div
          className="relative overflow-hidden"
          style={{ background: C.surface, minHeight: "60vh" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/demos/serenity-yoga/hero.jpg"
            alt="Yoga practitioner in tree pose on a misty Blue Ridge mountaintop"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "saturate(0.85) brightness(0.92)",
              display: "block",
            }}
          />
          <span
            className="absolute inline-flex items-center gap-2"
            style={{
              left: "24px",
              bottom: "24px",
              background: "rgba(244,237,227,0.92)",
              color: C.creamFg,
              fontFamily: monoFont,
              fontSize: "11px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              padding: "10px 16px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: C.accent,
              }}
            />
            Site tour
          </span>
        </div>
      </section>

      {/* Signature practice */}
      <section
        id="signature"
        style={{
          background: C.bg,
          padding: "96px 20px",
          borderBottom: `1px solid ${C.line}`,
        }}
        className="md:!px-9 md:!py-[140px]"
      >
        <div
          className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[88px]"
          style={{ maxWidth: "1180px", alignItems: "start" }}
        >
          <div
            className="reveal relative overflow-hidden"
            style={{
              aspectRatio: "4 / 5",
              background: C.surface,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/demos/serenity-yoga/sunset-meditation.png"
              alt="Sunrise meditation practice"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            <span
              className="absolute"
              style={{
                top: "18px",
                left: "18px",
                background: C.accent,
                color: "#fff",
                fontFamily: monoFont,
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontWeight: 500,
                padding: "6px 12px",
              }}
            >
              Most requested
            </span>
            <span
              className="absolute"
              style={{
                right: "20px",
                bottom: "18px",
                fontFamily: displayFont,
                fontStyle: "italic",
                fontSize: "64px",
                color: C.cream,
                opacity: 0.4,
                lineHeight: 1,
                fontWeight: 500,
              }}
            >
              01
            </span>
          </div>

          <div className="reveal">
            <span
              style={{
                fontFamily: monoFont,
                fontSize: "11px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: C.accentLift,
                marginBottom: "18px",
                display: "block",
              }}
            >
              Signature practice
            </span>
            <h2
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(36px, 5vw, 60px)",
                fontWeight: 400,
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
                marginBottom: "18px",
              }}
            >
              Vinyasa{" "}
              <em style={{ fontStyle: "italic", color: C.accentLift }}>
                at dawn.
              </em>
            </h2>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: "11px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: C.fg3,
                marginBottom: "28px",
              }}
            >
              From $32 · 60 minutes · 6:30 AM
            </div>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.7,
                color: C.fg2,
                maxWidth: "480px",
              }}
            >
              A heated, breath-led flow built for a sustained year-round
              practice — not a weekend reset. Most of our regulars credit this
              class for the rest of their week. The room is small on purpose.
              We learn your name on day one.
            </p>
            <div
              className="flex flex-col"
              style={{
                marginTop: "32px",
                borderTop: `1px solid ${C.line}`,
                paddingTop: "24px",
                gap: "14px",
              }}
            >
              {[
                ["Heat", "87° / 35% humidity"],
                ["Class size", "Eight, maximum"],
                ["Level", "All — adjustments by hand"],
                ["Frequency", "Mon · Wed · Fri"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-5"
                  style={{ fontSize: "14px", color: C.fg2 }}
                >
                  <span>{label}</span>
                  <span
                    style={{
                      fontFamily: monoFont,
                      fontSize: "11px",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: C.fg3,
                    }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="flex flex-wrap"
              style={{ marginTop: "36px", gap: "12px" }}
            >
              <a
                href="#"
                className="transition-colors duration-300 hover:bg-[#d6b079]"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "16px 28px",
                  background: C.cream,
                  color: "#0e0b08",
                  fontFamily: monoFont,
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                }}
              >
                Reserve a mat
              </a>
              <a
                href="#"
                className="transition-colors duration-300 hover:border-[#f4ede3] hover:text-[#f4ede3]"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "16px 26px",
                  border: `1px solid ${C.lineStrong}`,
                  color: C.cream,
                  fontFamily: monoFont,
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                }}
              >
                Meet your guide
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Three practices grid */}
      <section
        id="practices"
        style={{
          background: C.bg,
          padding: "96px 20px",
          borderBottom: `1px solid ${C.line}`,
        }}
        className="md:!px-9 md:!py-[140px]"
      >
        <div className="mx-auto" style={{ maxWidth: "1180px" }}>
          <div
            className="grid grid-cols-1 md:grid-cols-[0.6fr_1.4fr] md:items-end gap-5 md:gap-16"
            style={{ marginBottom: "64px" }}
          >
            <div className="reveal">
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: C.accentLift,
                }}
              >
                02 / Our practices
              </span>
            </div>
            <h2
              className="reveal"
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 400,
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
                maxWidth: "780px",
              }}
            >
              Three rooms, three temperaments.{" "}
              <em style={{ fontStyle: "italic", color: C.accentLift }}>
                Find yours.
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRACTICES.map((p) => (
              <article
                key={p.no}
                className="reveal flex flex-col transition-colors duration-300 hover:border-[#b98b4a]"
                style={{
                  border: `1px solid ${C.line}`,
                  background: C.bg2,
                }}
              >
                <div
                  className="overflow-hidden"
                  style={{
                    aspectRatio: "4 / 5",
                    background: C.surface,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt={p.alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div style={{ padding: "24px 22px 28px" }}>
                  <div
                    style={{
                      fontFamily: monoFont,
                      fontSize: "10px",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: C.accentLift,
                      marginBottom: "14px",
                    }}
                  >
                    {p.no}
                  </div>
                  <h3
                    style={{
                      fontFamily: displayFont,
                      fontSize: "30px",
                      fontWeight: 400,
                      letterSpacing: "-0.01em",
                      lineHeight: 1.05,
                      marginBottom: "10px",
                    }}
                  >
                    {p.titleRoman}
                    <em style={{ fontStyle: "italic", color: C.accentLift }}>
                      {p.titleItalic}
                    </em>
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: 1.65,
                      color: C.fg2,
                    }}
                  >
                    {p.body}
                  </p>
                  <div
                    className="flex justify-between"
                    style={{
                      marginTop: "18px",
                      fontFamily: monoFont,
                      fontSize: "10px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: C.fg3,
                    }}
                  >
                    <span>{p.frequency}</span>
                    <span>{p.price}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Your guide — cream section */}
      <section
        id="guide"
        style={{
          background: C.cream,
          color: C.creamFg,
          padding: "96px 20px",
        }}
        className="md:!px-9 md:!py-[140px]"
      >
        <div
          className="mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-[88px]"
          style={{ maxWidth: "1180px", alignItems: "start" }}
        >
          <div
            className="reveal overflow-hidden"
            style={{
              aspectRatio: "4 / 5",
              background: "#d8cdb9",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/demos/serenity-yoga/warrior-flatirons.png"
              alt="Lead instructor in warrior pose with mountains beyond"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          <div className="reveal">
            <span
              style={{
                fontFamily: monoFont,
                fontSize: "11px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: C.creamMute2,
              }}
            >
              03 / Your guide
            </span>
            <h2
              style={{
                fontFamily: displayFont,
                fontSize: "clamp(38px, 5vw, 64px)",
                fontWeight: 400,
                letterSpacing: "-0.02em",
                color: "#0e0b08",
                marginTop: "18px",
                marginBottom: "20px",
                lineHeight: 1.05,
              }}
            >
              Maren{" "}
              <em style={{ fontStyle: "italic", color: C.accent }}>
                Caldwell.
              </em>
            </h2>
            <div
              className="flex flex-wrap"
              style={{
                fontFamily: monoFont,
                fontSize: "11px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: C.creamMute2,
                marginBottom: "30px",
                gap: "18px",
              }}
            >
              <span>Founder &amp; lead</span>
              <span>· E-RYT 500</span>
              <span>· 14 years teaching</span>
            </div>

            <div>
              <p
                style={{
                  color: C.creamMute,
                  fontSize: "16px",
                  lineHeight: 1.75,
                  marginBottom: "16px",
                  maxWidth: "560px",
                }}
              >
                Maren trained in Mysore, returned to Asheville to open Serenity
                in 2017, and has taught a Friday-morning vinyasa class without
                missing a week since. She believes a yoga studio&apos;s first
                job is to be there next year, and the year after that.
              </p>
              <p
                style={{
                  color: C.creamMute,
                  fontSize: "16px",
                  lineHeight: 1.75,
                  marginBottom: "16px",
                  maxWidth: "560px",
                }}
              >
                The studio&apos;s other guides — three of them, all E-RYT —
                were once her students.
              </p>

              <div
                className="grid grid-cols-1 sm:grid-cols-2"
                style={{
                  marginTop: "32px",
                  borderTop: `1px solid ${C.lineCream}`,
                  paddingTop: "24px",
                  gap: "18px",
                }}
              >
                {GUIDE_CREDS.map((cred) => (
                  <div key={cred.label} style={{ fontSize: "13px", color: C.creamMute }}>
                    <strong
                      style={{
                        display: "block",
                        fontFamily: monoFont,
                        fontSize: "10px",
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: C.creamMute2,
                        marginBottom: "4px",
                        fontWeight: 500,
                      }}
                    >
                      {cred.label}
                    </strong>
                    {cred.value}
                  </div>
                ))}
              </div>

              <div
                className="flex flex-wrap"
                style={{ marginTop: "36px", gap: "12px" }}
              >
                <a
                  href="#"
                  className="transition-colors duration-300 hover:bg-transparent hover:text-[#0e0b08]"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "18px 28px",
                    background: "#0e0b08",
                    color: C.cream,
                    fontFamily: monoFont,
                    fontSize: "11px",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    border: "1px solid #0e0b08",
                  }}
                >
                  Book with Maren
                </a>
                <a
                  href="#"
                  className="transition-colors duration-300 hover:bg-[#0e0b08] hover:text-[#f4ede3]"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "18px 28px",
                    background: "transparent",
                    color: "#0e0b08",
                    fontFamily: monoFont,
                    fontSize: "11px",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    border: "1px solid #0e0b08",
                  }}
                >
                  Meet the team
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "40px 20px",
          borderTop: `1px solid ${C.lineCreamSoft}`,
          background: C.bg,
          color: C.fg3,
        }}
        className="md:!px-9"
      >
        <div
          className="mx-auto flex flex-col md:flex-row gap-3 md:items-center justify-between"
          style={{ maxWidth: "1180px" }}
        >
          <div
            style={{
              fontFamily: monoFont,
              fontSize: "12px",
              letterSpacing: "0.1em",
            }}
          >
            © {new Date().getFullYear()} {demo.business} · {demo.location.split(",")[0]}, NC
          </div>
          <Link
            href="/"
            style={{
              fontFamily: monoFont,
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Concept by ForgedHelix →
          </Link>
        </div>
      </footer>
    </div>
  );
}
