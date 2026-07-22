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
              Jac is a graph native programming langauge makes persistence, APIs, the frontend, and AI capabilities language features, not frameworks you assemble.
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
              Examples
            </h2>
            <p className={styles.body}>
              Live demos from{" "}
              <a
                href="https://github.com/jaseci-labs/this_is_jac"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.accent}
              >
                This is Jac
              </a>
              — fullstack, native, WASM, and graph-native, all in one codebase.
            </p>
          </div>

          <div className={styles.projectsShowcase}>
            <div className={styles.projectsCards}>
              <a
                className={`${styles.projectCard} ${styles.projectCardLittlex}`}
                href="https://github.com/jaseci-labs/this_is_jac/tree/main/littlex"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/littlex-logo.svg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={styles.littlexMedia}
                />
                <div className={styles.projectCardTop}>
                  <span className={styles.projectCardMeta}>One component</span>
                  <span className={styles.projectCardArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className={styles.projectCardTitle}>littleX</div>
                  <p className={styles.projectCardDesc}>
                    A full social app — auth, feed, follows, channels, and
                    profiles — embedded as a single &lt;LittleX/&gt; component.
                  </p>
                </div>
              </a>

              <a
                className={`${styles.projectCard} ${styles.projectCardNative}`}
                href="https://github.com/jaseci-labs/this_is_jac/tree/main/raylib_shooter"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/shooter_jac.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={styles.nativeMedia}
                />
                <div className={styles.projectCardTop}>
                  <span className={styles.projectCardMeta}>
                    jac nacompile
                  </span>
                  <span className={styles.projectCardArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className={styles.projectCardTitle}>Native Shooter</div>
                  <p className={styles.projectCardDesc}>
                    A raylib FPS compiled to machine code with a pure-Python
                    linker — benchmarked head-to-head against Zig.
                  </p>
                </div>
              </a>

              <a
                className={`${styles.projectCard} ${styles.projectCardAi}`}
                href="https://github.com/jaseci-labs/this_is_jac/blob/main/components/ByllmSection.jac"
                target="_blank"
                rel="noopener noreferrer"
              >
                <NeuralNetwork className={styles.networkCanvas} />
                <div className={styles.projectCardTop}>
                  <span className={styles.projectCardMeta}>by llm()</span>
                  <span className={styles.projectCardArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className={styles.projectCardTitle}>AI Ticket Triage</div>
                  <p className={styles.projectCardDesc}>
                    Write a typed signature and delegate the body to an LLM —
                    it returns validated objects, not loose text.
                  </p>
                </div>
              </a>

              <a
                className={`${styles.projectCard} ${styles.projectCardNetwork}`}
                href="https://github.com/jaseci-labs/this_is_jac/blob/main/guestbook.jac"
                target="_blank"
                rel="noopener noreferrer"
              >
                <NeuralNetwork className={styles.networkCanvas} />
                <div className={styles.projectCardTop}>
                  <span className={styles.projectCardMeta}>Live graph</span>
                  <span className={styles.projectCardArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className={styles.projectCardTitle}>
                    Guestbook &amp; Graph
                  </div>
                  <p className={styles.projectCardDesc}>
                    A persistent guestbook backed by walkers on a real graph —
                    sign it, then watch explore_graph traverse every node live.
                  </p>
                </div>
              </a>
            </div>

            <a
              className={styles.jacpacksBanner}
              href="https://github.com/jaseci-labs/this_is_jac"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore This is Jac"
            >
              <div className={styles.jacpacksTrack} aria-hidden="true">
                {Array.from({ length: 8 }, (_, i) => (
                  <span className={styles.jacpacksPhrase} key={i}>
                    Explore This is Jac →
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
