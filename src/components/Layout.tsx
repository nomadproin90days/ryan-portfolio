import { Outlet, Link, NavLink } from "react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from "../lib/site";

const NAV = [
  { to: "/about", label: "About" },
  { to: "/content", label: "Content & Video" },
  { to: "/#projects", label: "Work" },
  { to: "/digital-nomads", label: "Digital Nomads" },
  { to: "/journey", label: "Journey" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-ember focus:text-ink focus:px-4 focus:py-2 focus:rounded-full"
      >
        Skip to content
      </a>

      <header className="fixed top-0 inset-x-0 z-50">
        <div className="bg-ember text-ink">
          <Link
            to="/digital-nomads#free-pdf"
            className="block px-4 py-2 text-center text-[13px] font-semibold leading-snug hover:bg-black/10"
          >
            Free PDF: 7 remote gigs after landing abroad
            <span aria-hidden="true"> →</span>
          </Link>
        </div>

        <nav
          className="px-5 md:px-10 h-16 flex items-center justify-between bg-[#0e0d0b]/90 backdrop-blur-xl border-b border-white/10"
          aria-label="Primary"
        >
          <Link to="/" className="font-display text-base font-semibold tracking-tight text-foreground no-underline">
            Luxetide Studio
          </Link>

          <div className="flex items-center gap-6">
            <ul className="hidden lg:flex gap-5 list-none m-0 p-0">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="text-[13px] text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="hidden lg:inline-flex btn-ember !py-2 !px-4 text-sm">
              Get in touch
            </Link>
            <button
              type="button"
              className="lg:hidden flex flex-col gap-[5px] p-2 bg-transparent border-none"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className={`block w-5 h-0.5 bg-foreground transition-transform ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`block w-5 h-0.5 bg-foreground transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-foreground transition-transform ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed left-0 right-0 top-[var(--site-header)] bg-[#0e0d0b]/97 backdrop-blur-xl border-b border-white/10 z-40 flex flex-col px-5 py-6 gap-4 lg:hidden"
          >
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} onClick={close} className="text-base text-foreground">
                {item.label}
              </Link>
            ))}
            <Link to="/#writing" onClick={close} className="text-base text-muted-foreground">
              Writing
            </Link>
            <Link to="/contact" onClick={close} className="text-base text-ember-soft font-semibold mt-1">
              Get in touch
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="content" className="w-full flex-1 flex flex-col pb-16 pt-[var(--site-header)]">
        <Outlet />
      </main>

      <footer className="w-full border-t border-white/10 px-5 md:px-10 py-10 mt-auto">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-display font-semibold">Luxetide Studio</span>
            <span className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Luxetide Studio. All rights reserved.
            </span>
            <p className="text-xs text-muted-foreground max-w-sm">
              Based in Puerto Escondido, Oaxaca. Working remotely since 2019.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">Contact</span>
            <a className="hover:text-ember-soft" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="hover:text-ember-soft" href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="hover:text-ember-soft" href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:text-ember-soft" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a>
            <Link className="hover:text-ember-soft" to="/contact">Contact</Link>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">Free transcript tools</span>
            <Link className="hover:text-ember-soft" to="/instagram-transcript">Instagram transcript tool</Link>
            <Link className="hover:text-ember-soft" to="/tiktok-transcript">TikTok transcript tool</Link>
            <Link className="hover:text-ember-soft" to="/youtube-transcript">YouTube transcript tool</Link>
            <Link className="hover:text-ember-soft" to="/#writing">Writing</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
