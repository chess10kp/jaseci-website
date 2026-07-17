import type { CSSProperties } from "react";
import styles from "./CredibilityStrip.module.css";

/* Quiet trust band — real products shipping on Jac.
   No academic proof here: the page argues from code, not papers. */

const BUILT_WITH: { name: string; href: string }[] = [
  { name: "Tobu", href: "https://tobu.life/" },
  { name: "Pocketnest", href: "https://pocketnest.com/" },
];

export default function CredibilityStrip() {
  return (
    <aside className={styles.strip} aria-label="Credibility">
      <div className={styles.inner}>


        <div className={styles.built} aria-label="Built with Jac">
          <span className={styles.builtLabel}>Built with Jac</span>
          <ul className={styles.builtList}>
            {BUILT_WITH.map((item) => (
              <li key={item.name}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">{item.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
