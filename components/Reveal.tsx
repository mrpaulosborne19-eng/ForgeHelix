"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    // --- 1. Scroll-triggered .reveal class adds .in for opacity/translate ---
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    // --- 2. Final CTA accent-line reveal ---
    const cta = document.querySelector("section.final-cta");
    let ctaIo: IntersectionObserver | undefined;
    if (cta) {
      ctaIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              ctaIo?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.2, rootMargin: "0px 0px -10% 0px" },
      );
      ctaIo.observe(cta);
    }

    // --- 3. Hero photo zoom on mount ---
    const heroSection = document.querySelector(".hero-section");
    if (heroSection) {
      requestAnimationFrame(() => heroSection.classList.add("in-view"));
    }

    // --- 4. Sticky-nav: transparent while over hero, solid+blur after ---
    const nav = document.querySelector("nav.sticky") as HTMLElement | null;
    const hero = document.querySelector(".hero-section") as HTMLElement | null;
    let onScroll: (() => void) | undefined;
    if (nav && hero) {
      onScroll = () => {
        const heroBottom = hero.offsetTop + hero.offsetHeight * 0.6;
        if (window.scrollY < heroBottom) {
          nav.classList.add("is-over-hero");
          nav.classList.remove("is-scrolled");
        } else {
          nav.classList.remove("is-over-hero");
          nav.classList.add("is-scrolled");
        }
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      io.disconnect();
      ctaIo?.disconnect();
      if (onScroll) window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
