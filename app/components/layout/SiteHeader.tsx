// app/components/layout/SiteHeader.tsx
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SmartEmailButton from "../SmartEmailButton"; // 👈 added

/** Top-level nav (edit freely) */
const LINKS = [
  { href: "/industries", label: "Industries" },
  { href: "/solutions", label: "Solutions" },
  { href: "/patterns", label: "Solution Patterns" },
  { href: "/resources", label: "Resources" },
  { href: "/careers", label: "Careers" },
  { href: "/about", label: "About us" },
];

/** Centralized contact emails */
export const CONTACT_EMAIL = "info@skyveon.ai";
export const HR_EMAIL = "hr@skyveon.ai";

/** Small helper for job cards (use in Careers) */
export function ApplyEmailButton({
  subject,
  body,
  className = "",
}: {
  subject?: string;
  body?: string;
  className?: string;
}) {
  const subjectEncoded = encodeURIComponent(subject ?? "Application — Skyveon");
  const bodyEncoded = encodeURIComponent(body ?? "Hi Skyveon hiring team,\n\n");
  const href = `mailto:${HR_EMAIL}?subject=${subjectEncoded}&body=${bodyEncoded}`;
  return (
    <a
      href={href}
      className={[
        "inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold text-white",
        "bg-gradient-to-r from-brand to-brand-secondary hover:brightness-105 active:brightness-95 transition",
        "shadow-sm",
        className,
      ].join(" ")}
      aria-label="Apply via email"
    >
      Apply via Email
    </a>
  );
}

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu state
  const pathname = usePathname();

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50 transition-colors duration-300",
        "supports-[backdrop-filter]:backdrop-blur-md",
        scrolled
          ? "bg-white/80 supports-[backdrop-filter]:bg-white/60 border-b border-white/40"
          : "bg-white/50 supports-[backdrop-filter]:bg-white/30 border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        {/* Brand */}
        <a href="/" className="group flex items-center" aria-label="Skyveon Home">
          <span className="inline-flex items-center justify-center rounded-xl p-[2px] bg-gradient-to-r from-brand to-brand-secondary shadow-sm group-hover:shadow-md transition">
            <span className="flex items-center justify-center rounded-lg bg-white/90 px-2 py-1 supports-[backdrop-filter]:backdrop-blur-sm">
              <img
                src="/logo-icon.png"
                alt="Skyveon logo"
                className="h-9 w-auto md:h-10"
              />
            </span>
          </span>
        </a>

        {/* Desktop nav (hidden on mobile) */}
        <nav className="hidden md:flex items-center gap-2">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                className={[
                  "rounded-lg px-3 py-2 text-sm font-medium transition",
                  active
                    ? "text-gray-900 bg-white/50 supports-[backdrop-filter]:bg-white/30"
                    : "text-gray-800 hover:text-gray-900 hover:bg-white/30 supports-[backdrop-filter]:backdrop-blur-sm",
                ].join(" ")}
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </a>
            );
          })}

          {/* Contact → tries mail app, then shows Gmail/Outlook/Yahoo/Copy */}
          <SmartEmailButton
            to={CONTACT_EMAIL}
            label="Contact Us"
            subject="Hello from skyveon.ai"
            body={"Hi Skyveon team,\n\n"}
          />
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-black/10 bg-white/70"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className="block w-6 border-t-2 border-black" />
            <span className="block w-6 border-t-2 border-black" />
            <span className="block w-6 border-t-2 border-black" />
          </div>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-black/10 bg-white">
          <nav className="mx-auto max-w-7xl px-4 py-3 grid gap-2">
            {LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={[
                    "rounded-lg px-3 py-2 text-base transition",
                    active
                      ? "text-gray-900 bg-black/5"
                      : "text-gray-800 hover:text-gray-900 hover:bg-black/5",
                  ].join(" ")}
                >
                  {l.label}
                </a>
              );
            })}

            {/* Mobile Contact button (same smart behavior) */}
            <SmartEmailButton
              to={CONTACT_EMAIL}
              label="Contact Us"
              subject="Hello from skyveon.ai"
              body={"Hi Skyveon team,\n\n"}
              className="mt-1 rounded-xl bg-gradient-to-r from-brand to-brand-secondary px-4 py-2 text-base font-semibold text-white text-center hover:brightness-105 active:brightness-95 transition shadow-sm"
            />
          </nav>
        </div>
      )}
    </header>
  );
}