import Link from "next/link";
import { HelixMark } from "./HelixMark";
import { ThemeToggle } from "./ThemeToggle";
import { brand, navLinks } from "@/content/site";

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-bg/92 backdrop-blur-md border-b border-border">
      <div className="max-w-[1280px] mx-auto px-5 py-[14px] md:px-8 md:py-[18px] flex items-center justify-between gap-3 md:gap-6">
        <Link
          href="#"
          aria-label={`${brand.name} home`}
          className="flex items-center gap-[10px] font-display text-[1.125rem] md:text-[1.25rem] tracking-[-0.02em]"
        >
          <HelixMark className="w-[22px] h-[22px]" />
          {brand.name}
        </Link>

        <div className="hidden md:flex gap-9 text-[0.9375rem] text-fg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <ThemeToggle />
          <Link
            href="#book"
            className="btn-primary hidden md:inline-flex"
            style={{ padding: "10px 18px" }}
          >
            Book a call <span className="arrow">→</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
