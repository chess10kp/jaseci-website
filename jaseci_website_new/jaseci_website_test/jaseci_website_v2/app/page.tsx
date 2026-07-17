import styles from "./page.module.css";
import NavDetach from "./components/NavDetach";
import Navbar from "./components/Navbar";
import SectionReveal from "./components/SectionReveal";
import InstallBox from "./components/InstallBox";
import HeroCode from "./components/HeroCode";
import GraphIdea from "./components/GraphIdea";
import OspBox from "./components/OspBox";
import CapabilityPanels from "./components/CapabilityPanels";
import WhyJac from "./components/WhyJac";
import UseCases from "./components/UseCases";
import BlackHole from "./components/BlackHole";
import NeuralNetwork from "./components/NeuralNetwork";

export default function Home() {
  return (
    <div className={styles.page}>
      <NavDetach />
      <Navbar />

      {/* ---------- 1 · HERO ---------- */}
      <SectionReveal>
      <div className="heroBand">
      <section className={`${styles.section} ${styles.hero}`}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <h1 className={styles.heroHeadline}>
              One application model across client, server, and your data.
            </h1>
            <p className={`${styles.heroLede}`}>
              Jac is a modern programming langauge makes persistence, APIs, the frontend, and AI capabilities language features, not frameworks you assemble.
            </p>
            <ul className={styles.heroPoints}>
              <li>Fast development with static type checking everywhere</li>
              <li>Graph native programming model</li>
              <li>One click deploy to production to any database</li>
              <li>Built on PyPI and npm ecosystems</li>
            </ul>
            <InstallBox />
          </div>
          <div className={styles.heroVisual}>
            <HeroCode />
          </div>
        </div>
      </section>
      </div>
      </SectionReveal>

      {/* ---------- 4 · WHY JAC (four pillars) ---------- */}
      <SectionReveal>
        <WhyJac />
      </SectionReveal>

      {/* ---------- 2 · OBJECT-SPATIAL PROGRAMMING (the one idea) ---------- */}
      <SectionReveal>
      <div className="sectionDark">
        <section className={`${styles.section} ${styles.ospSection}`}>
          <OspBox />
        </section>
      </div>
      </SectionReveal>

      {/* ---------- 5 · USE JAC FOR (scroll-driven use cases) ---------- */}
      <SectionReveal>
        <UseCases />
      </SectionReveal>

      {/* ---------- PROJECTS ---------- */}
      <SectionReveal>
      <div className="sectionDark">
      <section
        className={`${styles.section} ${styles.projectsSection}`}
        id="projects"
      >
        <div className={styles.projectsLayout}>
          <div className={styles.projectsIntro}>
            <h2 className={`${styles.h2} ${styles.whyHeading}`}>
              Built with Jac
            </h2>
            <p className={styles.body}>
              Real applications written in the same language that runs their data,
              APIs, and UI.
            </p>
          </div>

          <div className={styles.projectsShowcase}>
            <div className={styles.projectsCards}>
              <a
                className={`${styles.projectCard} ${styles.projectCardTodo}`}
                href="https://github.com/jaseci-labs/jacpacks/tree/main/multi-user-todo-app"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/todo.gif"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={styles.todoMedia}
                />
                <div className={styles.projectCardTop}>
                  <span className={styles.projectCardMeta}>Built in Jac</span>
                  <span className={styles.projectCardArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className={styles.projectCardTitle}>Todo App</div>
                  <p className={styles.projectCardDesc}>
                    A full-stack to-do app — auth, database, and live sync, the
                    whole thing in a single Jac file.
                  </p>
                </div>
              </a>

              <a
                className={`${styles.projectCard} ${styles.projectCardFps}`}
                href="https://github.com/jaseci-labs/jac-fps"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/fps.gif"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={styles.fpsMedia}
                />
                <div className={styles.projectCardTop}>
                  <span className={styles.projectCardMeta}>
                    Built in a weekend
                  </span>
                  <span className={styles.projectCardArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className={styles.projectCardTitle}>FPS Game</div>
                  <p className={styles.projectCardDesc}>
                    A browser first-person shooter with enemy agents that adapt
                    to the way you play.
                  </p>
                </div>
              </a>

              <a
                className={`${styles.projectCard} ${styles.projectCardBlackhole}`}
                href="https://github.com/jaseci-labs/jac-blackhole"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BlackHole className={styles.blackholeCanvas} />
                <div className={styles.projectCardTop}>
                  <span className={styles.projectCardMeta}>Built in 4 Days</span>
                  <span className={styles.projectCardArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className={styles.projectCardTitle}>
                    Black Hole Simulation
                  </div>
                  <p className={styles.projectCardDesc}>
                    A real-time gravitational-lensing black hole, ray-marched
                    live in the browser.
                  </p>
                </div>
              </a>

              <a
                className={`${styles.projectCard} ${styles.projectCardNetwork}`}
                href="https://github.com/jaseci-labs/jac-research-agent"
                target="_blank"
                rel="noopener noreferrer"
              >
                <NeuralNetwork className={styles.networkCanvas} />
                <div className={styles.projectCardTop}>
                  <span className={styles.projectCardMeta}>Built solo</span>
                  <span className={styles.projectCardArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className={styles.projectCardTitle}>
                    Autonomous Research Agent
                  </div>
                  <p className={styles.projectCardDesc}>
                    A multi-agent researcher that reads the web, fact-checks
                    itself, and writes the report.
                  </p>
                </div>
              </a>
            </div>

            <a
              className={styles.jacpacksBanner}
              href="https://github.com/jaseci-labs/jacpacks/tree/main"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="See more JacPacks"
            >
              <div className={styles.jacpacksTrack} aria-hidden="true">
                {Array.from({ length: 8 }, (_, i) => (
                  <span className={styles.jacpacksPhrase} key={i}>
                    See more JacPacks →
                  </span>
                ))}
              </div>
            </a>
          </div>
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
