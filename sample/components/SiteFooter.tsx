import Link from "next/link";
import { profile, socialLinks } from "@/lib/content";

type SiteFooterProps = {
  variant?: "light" | "dark";
};

export default function SiteFooter({ variant = "light" }: SiteFooterProps) {
  const isDark = variant === "dark";

  return (
    <footer
      className={`${
        isDark ? "bg-surface-container text-on-surface" : "bg-surface-container text-on-surface"
      }`}
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-6 py-16 md:grid-cols-2 md:px-14 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="mb-4 font-headline-md text-headline-md text-primary">
            ONRUBIA J.P.
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant">
            © 2026 {profile.name} • Information Technology Graduate
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-label-sm text-label-sm uppercase text-secondary">
            Socials
          </span>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body-md text-body-md text-on-surface-variant transition-colors hover:text-secondary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-label-sm text-label-sm uppercase text-secondary">
            Quick Links
          </span>
          <Link
            href="/"
            className="font-body-md text-body-md text-on-surface-variant transition-colors hover:text-secondary"
          >
            Home
          </Link>
          <Link
            href="/projects"
            className="font-body-md text-body-md text-on-surface-variant transition-colors hover:text-secondary"
          >
            Work
          </Link>
          <Link
            href="/about"
            className="font-body-md text-body-md text-on-surface-variant transition-colors hover:text-secondary"
          >
            About
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-label-sm text-label-sm uppercase text-secondary">
            Contact
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="font-body-md text-body-md text-on-surface-variant transition-colors hover:text-secondary"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
