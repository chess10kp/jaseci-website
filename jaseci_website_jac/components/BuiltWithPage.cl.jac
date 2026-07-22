"""Built with Jaseci page. Mirrors app/built-with-jaseci/page.tsx.
Classes: `home` stem (page.module.css) + `builtwith` stem (bw).
"""

import from .Navbar { Navbar }
import from .SectionReveal { SectionReveal }
import from .ProjectShowcase { ProjectShowcase }

glob BW_COMPANIES: list[dict] = [
    {"name": "Ally", "logo": "/assets/images/partners/Ally_Financial.png", "href": "https://www.ally.com/", "blurb": "Digital banking & financial services", "caseStudyUrl": ""},
    {"name": "Tobu", "logo": "/assets/images/partners/tobu.png", "href": "https://tobu.life/", "blurb": "AI-powered creative tools", "caseStudyUrl": "https://blogs.jaseci.org/blog/posts/tobu-memory-graph-case-study"},
    {"name": "Pocketnest", "logo": "/assets/images/partners/pocketnest.png", "href": "https://pocketnest.com/", "blurb": "Personal finance platform", "caseStudyUrl": ""}
];

def:pub BuiltWithPage() -> JsxElement {
    return <div className="home_page builtwith_page">
        <Navbar/>

        {#* HERO *#}
        <SectionReveal>
            <section className="home_section builtwith_hero">
                <p className="home_eyebrow">✦ Showcase</p>
                <h1 className="builtwith_heroH1">
                    Built with <span className="home_accent">Jaseci</span>
                </h1>
                <p className="builtwith_lead">
                    From idea to production, all in Jac. Meet the companies and projects shipping AI-native applications with Jac and the Jaseci stack.
                </p>
            </section>
        </SectionReveal>

        {#* COMPANIES *#}
        <SectionReveal>
            <section className="home_section builtwith_companiesSection">
                <p className="home_eyebrow">Companies & organizations</p>
                <h2 className="home_h2">Building solutions with Jaseci</h2>
                <p className="home_body">
                    Industry teams using Jaseci to ship AI-native experiences in production.
                </p>

                <div className="builtwith_companyGrid">
                    {for c in BW_COMPANIES {
                        <div key={c["name"]} className="builtwith_company">
                            <a className="builtwith_companyMain" href={c["href"]} target="_blank" rel="noopener noreferrer" aria-label={c["name"]}>
                                <span className="builtwith_companyLogoWrap">
                                    <img src={c["logo"]} alt={(c["name"] as str) + " logo"} width={160} height={64} className="builtwith_companyLogo"/>
                                </span>
                                <span className="builtwith_companyName">{c["name"]}</span>
                                <span className="builtwith_companyBlurb">{c["blurb"]}</span>
                            </a>
                            {if c["caseStudyUrl"] {
                                <a className="builtwith_caseStudyLink" href={c["caseStudyUrl"]} target="_blank" rel="noopener noreferrer">Read the case study →</a>
                            }}
                        </div>
                    }}
                </div>
            </section>
        </SectionReveal>

        {#* FEATURED PROJECTS *#}
        <SectionReveal>
            <section className="home_section builtwith_projectsSection">
                <p className="home_eyebrow">Featured projects</p>
                <h2 className="home_h2">What developers are building</h2>
                <p className="home_body">
                    A curated set of products, platforms, and research projects built with Jac and the Jaseci stack.
                </p>

                <ProjectShowcase/>
            </section>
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
