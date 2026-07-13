"use client";

import { FiSun, FiMoon } from "react-icons/fi";
import styles from "./ThemeToggle.module.css";

/* ThemeToggle — the nav's light/dark switch: a sun icon (visible in dark mode,
   click to go light) and a moon icon (visible in light mode, click to go dark).
   Flips <html data-theme> and persists the choice as localStorage "jac-theme".
   First-visit default (OS preference) is applied by the pre-hydration script.

   Both icons are always in the DOM; CSS toggles visibility based on the current
   data-theme, so there's no hydration mismatch. */

export default function ThemeToggle() {
  const flip = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("jac-theme", next);
    } catch {
      /* storage blocked (private mode) — the flip still applies this visit */
    }
  };

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={flip}
      aria-label="Toggle light / dark mode"
      title="Toggle light / dark mode"
    >
      {/* Sun — visible in dark mode (click to switch to light) */}
      <FiSun className={styles.sun} size={18} aria-hidden="true" />
      {/* Moon — visible in light mode (click to switch to dark) */}
      <FiMoon className={styles.moon} size={18} aria-hidden="true" />
    </button>
  );
}
