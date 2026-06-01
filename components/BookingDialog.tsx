"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";

export function BookingDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [sent, setSent] = useState(false);
  const [hasWebsite, setHasWebsite] = useState<"yes" | "no" | null>(null);

  // Sync open state with the URL hash. #book opens, anything else closes.
  useEffect(() => {
    const sync = () => {
      const isBook = window.location.hash === "#book";
      const d = dialogRef.current;
      if (!d) return;
      if (isBook && !d.open) d.showModal();
      if (!isBook && d.open) d.close();
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  const clearHash = () => {
    if (typeof window === "undefined") return;
    if (window.location.hash === "#book") {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  };

  const handleClose = () => {
    clearHash();
    setSent(false);
    setHasWebsite(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    // Concept site — log to console for now. Wire to an endpoint
    // (email, CRM, Formspree, etc.) when ready to ship.
    // eslint-disable-next-line no-console
    console.log("[ForgedHelix booking request]", payload);
    setSent(true);
  };

  // Close when the user clicks the backdrop (the dialog element itself,
  // outside the inner content card).
  const onBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      dialogRef.current?.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={onBackdropClick}
      className="booking-dialog"
      aria-labelledby="booking-title"
    >
      <button
        type="button"
        aria-label="Close booking form"
        onClick={() => dialogRef.current?.close()}
        className="booking-close"
      >
        <span aria-hidden>✕</span>
      </button>

      {sent ? (
        <div className="booking-thanks">
          <div className="eyebrow">Thanks — got it.</div>
          <h2 id="booking-title">
            We&apos;ll reach out within{" "}
            <em className="italic text-accent">one business day.</em>
          </h2>
          <p>
            If anything urgent comes up before then, email{" "}
            <a href="mailto:hello@forgedhelix.com">hello@forgedhelix.com</a>{" "}
            or just call.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="booking-form"
          autoComplete="on"
        >
          <div className="eyebrow">Book a discovery call</div>
          <h2 id="booking-title">
            Tell us about your{" "}
            <em className="italic text-accent">business.</em>
          </h2>
          <p>
            Quick form, no spam. We&apos;ll reach back within one business
            day to set up a short call.
          </p>

          <label className="booking-field">
            <span>Name</span>
            <input
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
            />
          </label>

          <label className="booking-field">
            <span>Business name</span>
            <input
              name="business"
              type="text"
              required
              autoComplete="organization"
              placeholder="Your studio, shop, or company"
            />
          </label>

          <label className="booking-field">
            <span>Email address</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@business.com"
            />
          </label>

          <label className="booking-field">
            <span>Phone number</span>
            <input
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="(555) 555-5555"
            />
          </label>

          <fieldset className="booking-fieldset">
            <legend>Do you already have a website?</legend>
            <div className="booking-radio-row">
              <label className="booking-radio">
                <input
                  type="radio"
                  name="hasWebsite"
                  value="yes"
                  required
                  checked={hasWebsite === "yes"}
                  onChange={() => setHasWebsite("yes")}
                />
                <span>Yes</span>
              </label>
              <label className="booking-radio">
                <input
                  type="radio"
                  name="hasWebsite"
                  value="no"
                  required
                  checked={hasWebsite === "no"}
                  onChange={() => setHasWebsite("no")}
                />
                <span>No</span>
              </label>
            </div>
          </fieldset>

          {hasWebsite === "yes" && (
            <label className="booking-field">
              <span>What is it?</span>
              <input
                name="website"
                type="url"
                required
                autoComplete="url"
                placeholder="https://yourbusiness.com"
              />
            </label>
          )}

          <button type="submit" className="btn-primary booking-submit">
            Send it <span className="arrow">→</span>
          </button>
        </form>
      )}
    </dialog>
  );
}
