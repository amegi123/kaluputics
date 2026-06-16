"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#materials", label: "Materials" },
  { href: "#gallery", label: "Gallery" },
  { href: "#impact", label: "Impact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-trash-black/90 backdrop-blur-md border-b border-trash-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="group flex items-center gap-2">
          <span className="font-[family-name:var(--font-display)] text-2xl tracking-widest text-trash-white transition-colors group-hover:text-trash-red-bright">
            KALU
          </span>
          <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-trash-silver">
            PUTIK
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-trash-silver transition-colors hover:text-trash-red-bright"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://instagram.com/kaluputics"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-trash-red px-4 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-trash-red transition-all hover:bg-trash-red hover:text-trash-white"
            >
              Follow
            </a>
          </li>
        </ul>

        <button
          type="button"
          aria-label="Toggle menu"
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block h-0.5 w-6 bg-trash-white transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-trash-white transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-trash-white transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-trash-white/10 bg-trash-black/95 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-4 px-6 py-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-[family-name:var(--font-mono)] text-sm uppercase tracking-widest text-trash-silver"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://instagram.com/kaluputics"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-trash-red px-4 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-trash-red"
              >
                Follow @kaluputics
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
