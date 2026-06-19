"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavProps = {
  variant?: "light" | "dark";
};

export default function Nav({ variant = "light" }: NavProps) {
  const pathname = usePathname();
  const isDark = variant === "dark";

  const links = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b glass-nav ${
        isDark
          ? "border-outline-variant/20 bg-surface/80"
          : "border-outline-variant/20 bg-surface/80"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 md:px-16">
        <Link
          href="/"
          className="font-headline-md text-headline-md tracking-tighter text-primary"
        >
          ONRUBIA J.P.
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label-sm text-label-sm transition-colors ${
                  isActive
                    ? "border-b-2 border-secondary pb-1 font-bold text-secondary"
                    : "text-on-surface-variant hover:text-secondary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <a
          href="/resume.pdf"
          download
          className={`px-6 py-2 font-label-sm text-label-sm transition-all duration-200 active:scale-95 ${
            isDark
              ? "bg-secondary text-on-secondary hover:opacity-90"
              : "bg-primary text-on-primary hover:opacity-80"
          }`}
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
