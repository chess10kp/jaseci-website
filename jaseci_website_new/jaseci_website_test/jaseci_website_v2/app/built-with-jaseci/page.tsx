import type { Metadata } from "next";
import Image from "next/image";
import styles from "../page.module.css";
import bw from "./built-with-jaseci.module.css";
import Navbar from "../components/Navbar";
import SectionReveal from "../components/SectionReveal";
import ProjectShowcase from "./ProjectShowcase";

export const metadata: Metadata = {
  title: "Built with Jaseci · Jac",
  description:
    "Companies and projects shipping AI-native applications with Jac and the Jaseci stack — from idea to production, all in Jac.",
};

/* ── Companies in production ─────────────────────────────────────────── */
const companies = [
  {
    name: "Ally",
    logo: "/partners/Ally_Financial.png",
    href: "https://www.ally.com/",
    blurb: "Digital banking & financial services",
  },
  {
    name: "Tobu",
    logo: "/partners/tobu.png",
    href: "https://tobu.life/",
    blurb: "AI-powered creative tools",
    caseStudyUrl:
      "https://blogs.jaseci.org/blog/posts/tobu-memory-graph-case-study",
  },
  {
    name: "Pocketnest",
    logo: "/partners/pocketnest.png",
    href: "https://pocketnest.com/",
    blurb: "Personal finance platform",
  },
] as const;

export default function BuiltWithJaseciPage() {
  return (
    <div className={`${styles.page} ${bw.page}`}>
      <Navbar />

      {/* ────────── HERO ────────── */}
      <SectionReveal>
        <section className={`${styles.section} ${bw.hero}`}>
          <p className={styles.eyebrow}>✦ Showcase</p>
          <h1 className={bw.heroH1}>
            Built with <span className={styles.accent}>Jaseci</span>
          </h1>
          <p className={bw.lead}>
            From idea to production, all in Jac. Meet the companies and projects
            shipping AI-native applications with Jac and the Jaseci stack.
          </p>
        </section>
      </SectionReveal>

      {/* ────────── COMPANIES ────────── */}
      <SectionReveal>
        <section className={`${styles.section} ${bw.companiesSection}`}>
          <p className={styles.eyebrow}>Companies & organizations</p>
          <h2 className={styles.h2}>Building solutions with Jaseci</h2>
          <p className={styles.body}>
            Industry teams using Jaseci to ship AI-native experiences in
            production.
          </p>

          <div className={bw.companyGrid}>
            {companies.map((c) => (
              <div key={c.name} className={bw.company}>
                <a
                  className={bw.companyMain}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={c.name}
                >
                  <span className={bw.companyLogoWrap}>
                    <Image
                      src={c.logo}
                      alt={`${c.name} logo`}
                      width={160}
                      height={64}
                      className={bw.companyLogo}
                    />
                  </span>
                  <span className={bw.companyName}>{c.name}</span>
                  <span className={bw.companyBlurb}>{c.blurb}</span>
                </a>
                {"caseStudyUrl" in c && c.caseStudyUrl && (
                  <a
                    className={bw.caseStudyLink}
                    href={c.caseStudyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read the case study →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* ────────── FEATURED PROJECTS (client — video modal) ────────── */}
      <SectionReveal>
        <section className={`${styles.section} ${bw.projectsSection}`}>
          <p className={styles.eyebrow}>Featured projects</p>
          <h2 className={styles.h2}>What developers are building</h2>
          <p className={styles.body}>
            A curated set of products, platforms, and research projects built
            with Jac and the Jaseci stack.
          </p>

          <ProjectShowcase />
        </section>
      </SectionReveal>

      <SectionReveal>
        <footer className={styles.siteFooter}>
          <p className={styles.footerSimple}>
            © 2026 Jac contributors. Jac is free and open source software
            released under the MIT license. Made with ❤️ by Jaseci Labs.
          </p>
        </footer>
      </SectionReveal>
    </div>
  );
}
