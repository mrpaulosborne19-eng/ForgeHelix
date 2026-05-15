import Link from "next/link";
import { brand, industries, navLinks } from "@/content/site";

export function Footer() {
  return (
    <footer className="py-16 px-8 border-t border-border">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 md:gap-16">
        <div>
          <div className="font-display text-[1.5rem] tracking-[-0.02em] mb-4">
            {brand.name}
          </div>
          <p className="text-fg-muted text-[0.9375rem] max-w-[320px]">
            {brand.tagline}
          </p>
        </div>

        <FooterColumn title="Studio">
          {navLinks.map((link) => (
            <FooterLink key={link.href} href={link.href}>
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Industries">
          {industries.map((industry) => (
            <FooterLink key={industry} href="#">
              {industry}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Get in touch">
          <FooterLink href={`mailto:${brand.email}`}>{brand.email}</FooterLink>
          <FooterLink href="#contact">Book a call</FooterLink>
        </FooterColumn>
      </div>

      <div className="max-w-[1280px] mx-auto mt-16 pt-6 border-t border-border flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <p className="font-mono text-[0.75rem] tracking-[0.05em] text-fg-muted">
          © {new Date().getFullYear()} {brand.name} Studio
        </p>
        <p className="font-mono text-[0.75rem] tracking-[0.05em] text-fg-muted">
          Built by us, for us — naturally.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="font-mono text-[0.75rem] font-medium tracking-[0.12em] uppercase text-fg-muted mb-5">
        {title}
      </h4>
      <ul className="list-none flex flex-col gap-[10px]">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="text-[0.9375rem] text-fg hover:text-accent transition-colors"
      >
        {children}
      </Link>
    </li>
  );
}
