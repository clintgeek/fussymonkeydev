"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/notes", label: "Notes" },
  { href: "/about", label: "About" },
  { href: "https://github.com/clintgeek", label: "GitHub", external: true },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile menu closes via onClick on nav links — no effect needed.

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape" && isMobileOpen) {
        setIsMobileOpen(false);
      }
    },
    [isMobileOpen]
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-bg-primary/75 backdrop-blur-md border-b border-border-subtle/25"
          : "bg-transparent"
        }`}
      onKeyDown={handleKeyDown}
    >
      <nav
        className={`mx-auto max-w-6xl px-8 sm:px-12 flex items-center justify-between transition-all duration-300 ${isScrolled ? "py-3" : "py-4"
          }`}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="FussyMonkey.dev home"
        >
          <Image
            src="/images/monkey-logo.png"
            alt="FussyMonkey logo"
            width={20}
            height={20}
            priority
          />
          <span className="text-text-primary text-xs font-mono tracking-tight font-semibold">
            fussymonkey
            <span className="text-accent">.dev</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-4 text-xs font-mono text-text-secondary" role="list">
          {navLinks.map((link, idx) => (
            <li key={link.href} className="flex items-center gap-4">
              {idx > 0 && <span className="text-text-tertiary/30">/</span>}
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition-colors duration-200"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className={`transition-colors duration-200 ${pathname === link.href ||
                      (link.href !== "/" && pathname.startsWith(link.href))
                      ? "text-accent"
                      : "hover:text-text-primary"
                    }`}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-expanded={isMobileOpen}
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-5 h-px bg-text-secondary transition-all duration-200 ${isMobileOpen ? "rotate-45 translate-y-[4px]" : ""
              }`}
          />
          <span
            className={`block w-5 h-px bg-text-secondary transition-all duration-200 ${isMobileOpen ? "opacity-0" : ""
              }`}
          />
          <span
            className={`block w-5 h-px bg-text-secondary transition-all duration-200 ${isMobileOpen ? "-rotate-45 -translate-y-[4px]" : ""
              }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${isMobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        role="menu"
      >
        <ul className="px-8 pb-6 space-y-4 bg-bg-primary/95 backdrop-blur-md border-b border-border-subtle/25">
          {navLinks.map((link) => (
            <li key={link.href} role="menuitem">
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs font-mono text-text-secondary hover:text-text-primary transition-colors"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className={`block text-xs font-mono transition-colors ${pathname === link.href ||
                      (link.href !== "/" && pathname.startsWith(link.href))
                      ? "text-accent"
                      : "text-text-secondary hover:text-text-primary"
                    }`}
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
