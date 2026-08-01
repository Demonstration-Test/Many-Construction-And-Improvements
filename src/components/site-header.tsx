import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { business } from "../data/business";
import { withBasePath } from "../lib/paths";

const navigation = [
  ["Home", "/"],
  ["Roofing", "/roofing/"],
  ["Improvements", "/improvements/"],
  ["Our Work", "/work/"],
  ["Reviews", "/reviews/"],
  ["Contact", "/contact/"],
] as const;

export function SiteHeader({ currentPath }: { currentPath: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="wordmark" href={withBasePath("/")} aria-label={`${business.name}, home`}>
        <span>Many Construction</span>
        <span>And Improvements</span>
      </a>

      <button
        className="menu-button"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span>Menu</span>
        <i aria-hidden="true" />
      </button>

      <AnimatePresence initial={false}>
        <motion.nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`site-nav ${open ? "site-nav--open" : ""}`}
          initial={false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {navigation.map(([label, path]) => (
            <a
              key={path}
              href={withBasePath(path)}
              aria-current={currentPath === path ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </motion.nav>
      </AnimatePresence>
    </header>
  );
}
