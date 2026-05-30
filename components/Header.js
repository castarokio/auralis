"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/program-finder", label: "Program Finder" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="container nav-shell" aria-label="Main navigation">
        <Logo />
        <div className="desktop-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              className={pathname === link.href ? "active" : ""}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <Link className="btn ghost desktop-only" href="/program-finder">
            Find a service
          </Link>
          <Link className="btn primary desktop-only" href="/program-finder">
            Choose offer
          </Link>
          <button
            className="icon-btn mobile-only"
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mobile-layer" role="dialog" aria-modal="true">
          <button className="mobile-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />
          <aside className="mobile-panel">
            <div className="mobile-panel-head">
              <Logo compact />
              <button className="icon-btn" type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X size={22} />
              </button>
            </div>
            <div className="mobile-links">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </div>
            <Link className="btn primary full" href="/program-finder" onClick={() => setOpen(false)}>
              Choose an offer
            </Link>
          </aside>
        </div>
      )}
    </header>
  );
}
