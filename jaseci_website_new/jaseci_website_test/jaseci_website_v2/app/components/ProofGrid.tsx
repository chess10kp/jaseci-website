import type { CSSProperties } from "react";
import styles from "./ProofGrid.module.css";
import CaseStudyCarousel from "./CaseStudyCarousel";

/* ───────────────────────────────────────────────
   PROOF — card grid (per layout sketch).
   Top zone: a narrow stack of backer logos beside a
   wide enterprise case-study marquee (Pocketnest).
   Bottom zone: two research-paper cards side by side.
   Separate bordered cards on white, hairline borders,
   orange accent — no frame, no glow, no gradients.
   Pure server component — no client JS.
   ─────────────────────────────────────────────── */

type Logo = { src: string; label: string; brand?: string };

const LOGOS: Logo[] = [
  { src: "/logos/umich.svg", label: "University of Michigan" },
  { src: "/logos/nsf.svg", label: "U.S. National Science Foundation" },
  { src: "/logos/nvidia.svg", label: "NVIDIA", brand: "nvidia" },
];



export default function ProofGrid() {
  return (
    <section className={styles.frame} aria-label="Proof">
      <div className={styles.inner}>
        <header className={styles.head}>
          <h2 className={styles.headline}>
           Supported by
          </h2>
        </header>

        <div className={styles.layout}>
          {/* ── Top zone: logo stack + enterprise marquee ── */}
          <div className={styles.topRow}>
            {/* 02 — Company-backed: backer logos */}
            <div className={styles.logoCol} aria-label="Company-backed">
              <div className={styles.logoStack}>
                {LOGOS.map((l) => (
                  <div className={styles.logoCard} key={l.src}>
                    <span
                      className={`${styles.logoMark} ${
                        l.brand ? styles.logoMarkMask : styles.logoMarkImg
                      }`}
                      role="img"
                      aria-label={l.label}
                      style={
                        l.brand
                          ? ({
                              "--logo": `url(${l.src})`,
                              "--brand": l.brand,
                            } as CSSProperties)
                          : { backgroundImage: `url(${l.src})` }
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 01 — Enterprise-backed: case-study carousel */}
            <CaseStudyCarousel />
          </div>


        </div>
      </div>
    </section>
  );
}
