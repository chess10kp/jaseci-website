"""Home page shell. Mirrors the original app/page.tsx: hero, why-jac, OSP,
use-cases, built-with projects, footer. Classes: `home` stem (page.module.css).
"""

import from .Navbar { Navbar }
import from .SectionReveal { SectionReveal }
import from .InstallBox { InstallBox }
import from .HeroCode { HeroCode }
import from .WhyJac { WhyJac }
import from .OspBox { OspBox }
import from .UseCases { UseCases }
import from "./BlackHole" { BlackHole }
import from "./NeuralNetwork" { NeuralNetwork }

def:pub HomePage() -> JsxElement {
    return <div className="home_page">
        <Navbar/>

        {#* ---------- 1 · HERO ---------- *#}
        <SectionReveal>
            <div className="heroBand">
                <section className="home_section home_hero">
                    <div className="home_heroGrid">
                        <div className="home_heroCopy">
                            <h1 className="home_heroHeadline">
                                One application model across client, server, and your data.
                            </h1>
                            <p className="home_heroLede">
                                Jac is a graph native programming langauge makes persistence, APIs, the frontend, and AI capabilities language features, not frameworks you assemble.
                            </p>
                            <ul className="home_heroPoints">
                                <li>Fast development with static type checking everywhere</li>
                                <li>Graph native programming model</li>
                                <li>One click deploy to production to any database</li>
                                <li>Built on PyPI and npm ecosystems</li>
                            </ul>
                            <InstallBox/>
                        </div>
                        <div className="home_heroVisual">
                            <HeroCode/>
                        </div>
                    </div>
                </section>
            </div>
        </SectionReveal>

        {#* ---------- 4 · WHY JAC ---------- *#}
        <SectionReveal>
            <WhyJac/>
        </SectionReveal>

        {#* ---------- 2 · OBJECT-SPATIAL PROGRAMMING ---------- *#}
        <SectionReveal>
            <div className="sectionDark">
                <section className="home_section home_ospSection">
                    <OspBox/>
                </section>
            </div>
        </SectionReveal>

        {#* ---------- 5 · USE JAC FOR ---------- *#}
        <SectionReveal>
            <UseCases/>
        </SectionReveal>

        {#* ---------- PROJECTS ---------- *#}
        <SectionReveal>
            <div className="sectionDark">
                <section className="home_section home_projectsSection" id="projects">
                    <div className="home_projectsLayout">
                        <div className="home_projectsIntro">
                            <h2 className="home_h2 home_whyHeading">Built with Jac</h2>
                            <p className="home_body">
                                Real applications written in the same language that runs their data, APIs, and UI.
                            </p>
                        </div>

                        <div className="home_projectsShowcase">
                            <div className="home_projectsCards">
                                <a
                                    className="home_projectCard home_projectCardTodo"
                                    href="https://github.com/jaseci-labs/jacpacks/tree/main/multi-user-todo-app"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <img src="/todo.gif" alt="" aria-hidden="true" loading="lazy" className="home_todoMedia"/>
                                    <div className="home_projectCardTop">
                                        <span className="home_projectCardMeta">Built in Jac</span>
                                        <span className="home_projectCardArrow" aria-hidden="true">↗</span>
                                    </div>
                                    <div>
                                        <div className="home_projectCardTitle">Todo App</div>
                                        <p className="home_projectCardDesc">
                                            A full-stack to-do app — auth, database, and live sync, the whole thing in a single Jac file.
                                        </p>
                                    </div>
                                </a>

                                <a
                                    className="home_projectCard home_projectCardFps"
                                    href="https://github.com/jaseci-labs/jac-fps"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <img src="/fps.gif" alt="" aria-hidden="true" loading="lazy" className="home_fpsMedia"/>
                                    <div className="home_projectCardTop">
                                        <span className="home_projectCardMeta">Built in a weekend</span>
                                        <span className="home_projectCardArrow" aria-hidden="true">↗</span>
                                    </div>
                                    <div>
                                        <div className="home_projectCardTitle">FPS Game</div>
                                        <p className="home_projectCardDesc">
                                            A browser first-person shooter with enemy agents that adapt to the way you play.
                                        </p>
                                    </div>
                                </a>

                                <a
                                    className="home_projectCard home_projectCardBlackhole"
                                    href="https://github.com/jaseci-labs/jac-blackhole"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <BlackHole className="home_blackholeCanvas"/>
                                    <div className="home_projectCardTop">
                                        <span className="home_projectCardMeta">Built in 4 hours</span>
                                        <span className="home_projectCardArrow" aria-hidden="true">↗</span>
                                    </div>
                                    <div>
                                        <div className="home_projectCardTitle">Black Hole Simulation</div>
                                        <p className="home_projectCardDesc">
                                            A real-time gravitational-lensing black hole, ray-marched live in the browser.
                                        </p>
                                    </div>
                                </a>

                                <a
                                    className="home_projectCard home_projectCardNetwork"
                                    href="https://github.com/jaseci-labs/jac-research-agent"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <NeuralNetwork className="home_networkCanvas"/>
                                    <div className="home_projectCardTop">
                                        <span className="home_projectCardMeta">Built solo</span>
                                        <span className="home_projectCardArrow" aria-hidden="true">↗</span>
                                    </div>
                                    <div>
                                        <div className="home_projectCardTitle">Autonomous Research Agent</div>
                                        <p className="home_projectCardDesc">
                                            A multi-agent researcher that reads the web, fact-checks itself, and writes the report.
                                        </p>
                                    </div>
                                </a>
                            </div>

                            <a
                                className="home_jacpacksBanner"
                                href="https://github.com/jaseci-labs/jacpacks/tree/main"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="See more JacPacks"
                            >
                                <div className="home_jacpacksTrack" aria-hidden="true">
                                    {for i in range(8) {
                                        <span className="home_jacpacksPhrase" key={str(i)}>See more JacPacks →</span>
                                    }}
                                </div>
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </SectionReveal>

        <SectionReveal>
            <footer className="home_siteFooter">
                <p className="home_footerSimple">
                    © 2026 Jac contributors. Jac is free and open source software released under the MIT license. Made with ❤️ by Jaseci Labs.
                </p>
            </footer>
        </SectionReveal>
    </div>;
}
