"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navLinks, personal } from "@/lib/data";
import { EASE } from "@/lib/motion";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 24));
  }, [scrollY]);

  // Track which section is in view to highlight the matching nav link.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50"
      style={{
        background: scrolled ? "rgba(7,8,16,0.8)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid transparent",
        transition:
          "background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease",
      }}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="text-lg font-bold tracking-tight text-accent"
          aria-label="WH — back to top"
        >
          WH
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors duration-300 ${
                active === link.href
                  ? "text-accent"
                  : "text-secondary hover:text-primary"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={personal.resumeUrl}
            download="Wyatt-Harris-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-accent px-4 py-1.5 text-sm text-accent transition-colors duration-300 hover:bg-accent hover:text-white"
          >
            <Download className="h-4 w-4" strokeWidth={1.5} />
            Resume
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="text-primary md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? (
            <X className="h-6 w-6" strokeWidth={1.5} />
          ) : (
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          )}
        </button>
      </nav>

      {/* Mobile slide-down glass panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden border-b border-line md:hidden"
            style={{
              background: "rgba(7,8,16,0.92)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
            }}
          >
            <div className="flex flex-col gap-1 px-5 pb-5 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm ${
                    active === link.href
                      ? "text-accent"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={personal.resumeUrl}
                download="Wyatt-Harris-Resume.pdf"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-accent px-4 py-2 text-sm text-accent"
              >
                <Download className="h-4 w-4" strokeWidth={1.5} />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
