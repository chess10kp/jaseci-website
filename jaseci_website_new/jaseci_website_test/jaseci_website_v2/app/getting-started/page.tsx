import type { Metadata } from "next";
import styles from "../page.module.css";
import gs from "./getting-started.module.css";
import Navbar from "../components/Navbar";
import SectionReveal from "../components/SectionReveal";
import InstallMethods from "../components/InstallMethods";

export const metadata: Metadata = {
  title: "Get Started · Jac",
  description:
    "Install Jac and build your first application in minutes — CLI, native binary, REST API, full-stack web, desktop, mobile, WASM, or a publishable package.",
};

const EDITOR_LINKS = [
  {
    label: "VS Code Marketplace",
    href: "https://marketplace.visualstudio.com/items?itemName=jaseci-labs.jaclang-extension",
  },
  {
    label: "Neovim",
    href: "https://github.com/chess10kp/jac.nvim",
  },
] as const;

const NEXT_STEPS = [
  {
    label: "Guide",
    title: "Quick guide",
    desc: "The fastest end-to-end walkthrough of the Jac language and toolchain.",
    href: "https://docs.jaseci.org/quick-guide/",
  },
  {
    label: "Reference",
    title: "Full docs",
    desc: "Language reference, graph patterns, server, client, and deployment guides.",
    href: "https://docs.jaseci.org/",
  },
  {
    label: "Community",
    title: "Join our Discord",
    desc: "Ask questions, share what you're building, and get help from the team.",
    href: "https://discord.gg/SJydGR9hrQ",
  },
] as const;

export default function GettingStartedPage() {
  return (
    <div className={`${styles.page} ${gs.docPage}`}>
      <Navbar />

      {/* ────────── INSTALL ────────── */}
      <SectionReveal>
        <section className={`${styles.section} ${gs.docSection}`}>
          <h2 className={styles.h2}>Install Jac</h2>
          <p className={styles.body}>
            Jac installs on macOS and Linux with a single script, package
            manager, or container image. See the{" "}
            <a
              href="https://docs.jaseci.org/quick-guide/install/"
              target="_blank"
              rel="noopener noreferrer"
            >
              install docs
            </a>{" "}
            for system requirements and every supported channel.
          </p>
          <InstallMethods />
        </section>
      </SectionReveal>

      {/* ────────── VS CODE EXTENSION ────────── */}
      <SectionReveal>
        <section className={`${styles.section} ${gs.docSection}`}>
          <h2 className={styles.h2}>Get the VS Code extension</h2>
          <p className={styles.body}>
            For syntax highlighting, code completion, and diagnostics support,
            install the Jac extension from:
          </p>
          <ul className={gs.docList}>
            {EDITOR_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </SectionReveal>

      {/* ────────── AGENT SKILLS ────────── */}
      <SectionReveal>
        <section className={`${styles.section} ${gs.docSection}`}>
          <h2 className={styles.h2}>Get Jac skills</h2>
          <p className={styles.body}>
            Jac agent skills keep your AI coding assistants aligned with the
            latest language updates and best practices.
          </p>
          <p className={gs.installWith}>Install with:</p>
          <pre
            className={gs.code}
            aria-label="Export Jac guides as Claude Code agent skills"
          >
            <code>
              <span className={gs.line}>
                <span className={gs.prompt} aria-hidden="true">
                  $
                </span>
                jac guide --export ~/.claude/skills
              </span>
            </code>
          </pre>
        </section>
      </SectionReveal>

      {/* ────────── NEXT STEPS (dark band) ────────── */}
      <SectionReveal>
        <div className="sectionDark">
          <section className={`${styles.section} ${gs.docSection}`}>
            <h2 className={styles.h2}>Get Started.</h2>

            <div className={gs.nextGrid}>
              {NEXT_STEPS.map((card) => (
                <a
                  key={card.title}
                  className={gs.nextCard}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className={gs.nextLabel}>{card.label}</span>
                  <p className={gs.nextTitle}>{card.title}</p>
                  <p className={gs.nextDesc}>{card.desc}</p>
                </a>
              ))}
            </div>
          </section>
        </div>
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
