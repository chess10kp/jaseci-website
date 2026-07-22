"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "../page.module.css";

/* ───────────────────────────────────────────────
   Navbar — the sticky top nav, shared across every
   route. The nav classes live in page.module.css
   (navDock / nav / brand / navLinks / corner …) and
   are imported here so there's a single source of
   truth for the styling. Internal routes use
   next/link for client-side navigation; external
   destinations stay as plain <a> tags.

   On narrow viewports the inline link row is swapped
   for a hamburger button that opens the same links as
   a dropdown panel (see .menuToggle / .navLinksOpen /
   .menuBackdrop in page.module.css). The links are the
   same DOM on every breakpoint — the mobile dropdown
   just reflows .navLinks via CSS.
   ─────────────────────────────────────────────── */

const NAV_LINKS = [
  { label: "Install", href: "/getting-started", internal: true },
  { label: "Built with Jac", href: "/built-with-jaseci", internal: true },
  { label: "Community", href: "/community", internal: true },
  { label: "Blog", href: "/blog", internal: true },
  { label: "About", href: "/about-us", internal: true },
  {
    label: "Docs",
    href: "https://docs.jaseci.org/quick-guide/",
    internal: false,
  },
  { label: "Privacy", href: "/privacy-policy", internal: true },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape and when the viewport grows past the
  // mobile breakpoint, so a stale `open` state never lingers on desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className={styles.navDock}>
      {/* full-viewport tap target that closes the open mobile menu */}
      {open && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={styles.menuBackdrop}
          onClick={() => setOpen(false)}
        />
      )}
      <nav className={styles.nav}>
        <div className={styles.brand}>
          <img className={styles.brandMark} src="/jaseci-logo.png" alt="Jaseci" />
          <Link href="/">Jac</Link>
        </div>

        <div
          id="nav-links"
          className={`${styles.navLinks} ${open ? styles.navLinksOpen : ""}`}
        >
          {NAV_LINKS.map((link) =>
            link.internal ? (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            )
          )}
          <a
            href="https://github.com/jaseci-labs/jaseci"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navIcon}
            aria-label="GitHub"
            onClick={() => setOpen(false)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.2 3.44 9.6 8.21 11.16.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.37-1.34-1.74-1.34-1.74-1.09-.73.08-.72.08-.72 1.21.08 1.84 1.22 1.84 1.22 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.84 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 3-.4c1.02 0 2.05.13 3 .4 2.28-1.53 3.29-1.21 3.29-1.21.66 1.64.24 2.86.12 3.16.77.83 1.23 1.88 1.23 3.17 0 4.54-2.81 5.53-5.49 5.83.43.36.81 1.08.81 2.18 0 1.58-.01 2.85-.01 3.24 0 .31.21.68.83.56A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z"/>
            </svg>
          </a>
          <a
            href="https://discord.gg/SJydGR9hrQ"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navIcon}
            aria-label="Discord"
            onClick={() => setOpen(false)}
          >
            <svg width="20" height="20" viewBox="0 0 127.14 96.36" fill="currentColor" aria-hidden>
              <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
            </svg>
          </a>
        </div>

        {/* hamburger / close toggle — mobile only (hidden on desktop via CSS) */}
        <button
          type="button"
          className={`${styles.menuToggle} ${open ? styles.menuToggleOpen : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden />
          <span aria-hidden />
          <span aria-hidden />
        </button>

        <span aria-hidden className={`${styles.corner} ${styles.cornerTL}`} />
        <span aria-hidden className={`${styles.corner} ${styles.cornerTR}`} />
        <span aria-hidden className={`${styles.corner} ${styles.cornerBL}`} />
        <span aria-hidden className={`${styles.corner} ${styles.cornerBR}`} />
      </nav>
    </div>
  );
}
