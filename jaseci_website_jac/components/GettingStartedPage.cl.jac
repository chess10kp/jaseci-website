"""Get Started page. Mirrors app/getting-started/page.tsx.
Classes: `home` stem (page.module.css) + `gettingstarted` stem.
"""

import from .Navbar { Navbar }
import from .SectionReveal { SectionReveal }
import from .InstallMethods { InstallMethods }

glob GS_EDITOR_LINKS: list[dict] = [
    {"label": "VS Code Marketplace", "href": "https://marketplace.visualstudio.com/items?itemName=jaseci-labs.jaclang-extension"},
    {"label": "Neovim", "href": "https://github.com/chess10kp/jac.nvim"}
];

glob GS_NEXT_STEPS: list[dict] = [
    {"label": "Guide", "title": "Quick guide", "desc": "The fastest end-to-end walkthrough of the Jac language and toolchain.", "href": "https://docs.jaseci.org/quick-guide/"},
    {"label": "Reference", "title": "Full docs", "desc": "Language reference, graph patterns, server, client, and deployment guides.", "href": "https://docs.jaseci.org/"},
    {"label": "Community", "title": "Join our Discord", "desc": "Ask questions, share what you're building, and get help from the team.", "href": "https://discord.gg/SJydGR9hrQ"}
];

def:pub GettingStartedPage() -> JsxElement {
    return <div className="home_page gettingstarted_docPage">
        <Navbar/>

        {#* INSTALL *#}
        <SectionReveal>
            <section className="home_section gettingstarted_docSection">
                <h2 className="home_h2">Install Jac</h2>
                <p className="home_body">
                    Jac installs on macOS and Linux with a single script, package manager, or container image. See the{" "}
                    <a href="https://docs.jaseci.org/quick-guide/install/" target="_blank" rel="noopener noreferrer">install docs</a>{" "}
                    for system requirements and every supported channel.
                </p>
                <InstallMethods/>
            </section>
        </SectionReveal>

        {#* VS CODE EXTENSION *#}
        <SectionReveal>
            <section className="home_section gettingstarted_docSection">
                <h2 className="home_h2">Get the VS Code extension</h2>
                <p className="home_body">
                    For syntax highlighting, code completion, and diagnostics support, install the Jac extension from:
                </p>
                <ul className="gettingstarted_docList">
                    {for link in GS_EDITOR_LINKS {
                        <li key={link["label"]}>
                            <a href={link["href"]} target="_blank" rel="noopener noreferrer">{link["label"]}</a>
                        </li>
                    }}
                </ul>
            </section>
        </SectionReveal>

        {#* AGENT SKILLS *#}
        <SectionReveal>
            <section className="home_section gettingstarted_docSection">
                <h2 className="home_h2">Get Jac skills</h2>
                <p className="home_body">
                    Jac agent skills help your agent write Jac.
                </p>
                <pre className="gettingstarted_code" aria-label="Export Jac guides as Claude Code agent skills">
                    <code>
                        <span className="gettingstarted_line">
                            <span className="gettingstarted_prompt" aria-hidden="true">$</span>
                            jac guide --export ~/.claude/skills
                        </span>
                    </code>
                </pre>
            </section>
        </SectionReveal>

        {#* NEXT STEPS (dark band) *#}
        <SectionReveal>
            <div className="sectionDark">
                <section className="home_section gettingstarted_docSection">
                    <h2 className="home_h2">Get Started.</h2>

                    <div className="gettingstarted_nextGrid">
                        {for card in GS_NEXT_STEPS {
                            <a key={card["title"]} className="gettingstarted_nextCard" href={card["href"]} target="_blank" rel="noopener noreferrer">
                                <span className="gettingstarted_nextLabel">{card["label"]}</span>
                                <p className="gettingstarted_nextTitle">{card["title"]}</p>
                                <p className="gettingstarted_nextDesc">{card["desc"]}</p>
                            </a>
                        }}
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
