import type { ReactNode } from "react";
import Navbar from "../Navbar";
import SectionReveal from "../SectionReveal";
import SiteFooter from "../SiteFooter";
import styles from "../../page.module.css";
import content from "./content.module.css";

type ContentPageShellProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  heroClassName?: string;
};

export default function ContentPageShell({
  eyebrow,
  title,
  lead,
  children,
  heroClassName,
}: ContentPageShellProps) {
  return (
    <div className={styles.page}>
      <Navbar />

      <SectionReveal>
        <section className={`${styles.section} ${content.hero} ${heroClassName ?? ""}`}>
          <p className={styles.eyebrow}>
            <span className={styles.accent}>//</span> {eyebrow}
          </p>
          <h1 className={content.heroH1}>{title}</h1>
          {lead ? <p className={content.lead}>{lead}</p> : null}
        </section>
      </SectionReveal>

      {children}

      <SiteFooter />
    </div>
  );
}
