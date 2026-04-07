"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
  { href: "/resume", label: "Resume" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#141414]/95 shadow-lg shadow-black/40 backdrop-blur-md"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1920px] flex-col gap-3 px-4 py-3 sm:px-8 lg:px-12">
        <div className="flex h-14 items-center justify-between sm:h-16">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-[var(--netflix-red)] sm:text-2xl"
          >
            {/** Wordmark — replace with your name or brand */}
            Portfolio
          </Link>
          <nav className="flex items-center gap-5 text-sm font-medium text-zinc-300 sm:gap-8 sm:text-[15px]">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="transition-colors hover:text-white"
              >
                {label}
              </Link>
            ))}
            <a
              href="mailto:yatin290103@gmail.com"
              className="hidden rounded border border-white/30 px-3 py-1 text-xs uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white/10 sm:inline-block"
            >
              Contact
            </a>
          </nav>
        </div>
        <div className="flex w-full flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-3 text-[var(--netflix-red)]">
          <a
            href="https://github.com/yatindaketi"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--netflix-red)] bg-[rgba(255,0,0,0.08)] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition hover:bg-[rgba(255,0,0,0.16)]"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.263.82-.583 0-.288-.01-1.05-.015-2.06-3.338.725-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.73.082-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.42-1.305.762-1.606-2.665-.304-5.466-1.333-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.125-.304-.535-1.527.115-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 013.005-.403c1.02.005 2.045.138 3.005.404 2.28-1.553 3.285-1.23 3.285-1.23.655 1.65.245 2.872.12 3.176.77.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.81 1.103.81 2.225 0 1.606-.015 2.9-.015 3.293 0 .323.21.698.825.58C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/daketi-yatin-a50683204/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--netflix-red)] bg-[rgba(255,0,0,0.08)] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition hover:bg-[rgba(255,0,0,0.16)]"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.025-3.038-1.852-3.038-1.853 0-2.136 1.445-2.136 2.939v5.668h-3.554V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.602 0 4.268 2.369 4.268 5.455v6.288zM5.337 7.433c-1.144 0-2.072-.93-2.072-2.075 0-1.146.928-2.075 2.072-2.075 1.146 0 2.075.929 2.075 2.075 0 1.145-.929 2.075-2.075 2.075zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.727v20.545C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.273V1.727C24 .774 23.2 0 22.225 0z" />
            </svg>
            LinkedIn
          </a>
          <a
            href="mailto:yatin290103@gmail.com"
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--netflix-red)] bg-[rgba(255,0,0,0.08)] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition hover:bg-[rgba(255,0,0,0.16)]"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
