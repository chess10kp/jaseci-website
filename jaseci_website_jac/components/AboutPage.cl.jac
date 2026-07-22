"""About page. Mirrors app/about-us/page.tsx.
Classes: `home` stem (page.module.css) + `aboutus` stem (au).
"""

import from .Navbar { Navbar }
import from .SectionReveal { SectionReveal }

glob AU_TEAM: list[dict] = [
    {
        "name": "Jason Mars",
        "title": "Founder · Computer Science Professor, University of Michigan",
        "image": "/assets/images/leadership_team/Jason.png",
        "description": "Prof. Jason Mars is the founder and architect of Jaseci. His expertise is demonstrated by over 100 research papers, 30+ patents, and his bestselling book, “Breaking Bots.” As a serial entrepreneur, his ventures have delivered cutting-edge AI to over 20 million users, raised over $62M in funding, and earned him accolades like the prestigious CARAH Award and Crain's 40 under 40.",
        "linkedin": "https://linkedin.com/in/drjasonmars",
        "twitter": "https://x.com/drjasonmars",
        "website": "https://www.jasonmars.org"
    },
    {
        "name": "Lingjia Tang",
        "title": "Computer Science Professor, University of Michigan",
        "image": "/assets/images/leadership_team/Lingjia.png",
        "description": "Prof. Lingjia is an award-winning researcher in AI systems, recognised with the Google Research Award, Facebook Research Award, ISCA Hall of Fame, and MICRO Hall of Fame. As a co-founder of AI companies Myca.ai and Clinc, she built technology serving tens of millions of enterprise users and helped raise $70 million in venture capital for her prior company.",
        "linkedin": "https://linkedin.com/in/lingjia-tang-a7667912",
        "twitter": "https://x.com/Lingjia781856",
        "website": "https://lingjia.org"
    },
    {
        "name": "Yiping Kang",
        "title": "Research Fellow, University of Michigan",
        "image": "/assets/images/leadership_team/Yiping.png",
        "description": "Dr. Yiping Kang is a research expert in natural language processing, computer vision, computer architecture and systems, with numerous publications at top tier academic conferences including ISCA, ASPLOS, ACL and NeurIPS. Previously, he was Head of Product at Clinc, a conversational AI startup, leading the product development of the world's most sophisticated conversational AI platform serving millions of users worldwide.",
        "linkedin": "https://linkedin.com/in/yipingkang0608",
        "twitter": "https://x.com/yipingkang",
        "website": "https://ypkang.github.io"
    },
    {
        "name": "Kris Flaunter",
        "title": "Advisor · Professor of Engineering Practice, EECS, University of Michigan",
        "image": "/assets/images/leadership_team/Krisztian.png",
        "description": "Kris Flaunter is a Professor of Engineering Practice at the University of Michigan, serving as an advisor to students and researchers. Before his current academic role, he built an extensive career in the tech industry, holding leadership positions such as Director of Strategy, Emerging Technology and Incubation at Cisco and CEO of Banzai Cloud. Previously, he was the VP of Research and Development at ARM, where his work on power-efficient computing earned him the 2017 ISCA influential paper award.",
        "linkedin": "https://linkedin.com/in/kflautner",
        "twitter": "",
        "website": "https://linkedin.com/in/kflautner"
    },
    {
        "name": "Jayanaka Dantanarayana",
        "title": "PhD Candidate, University of Michigan",
        "image": "/assets/images/leadership_team/Jayanaka.png",
        "description": "Jayanaka Dantanarayana is a multidisciplinary researcher and PhD student at the University of Michigan's Jaseci Research Laboratory. His work centers on developing novel AI-integration techniques to simplify the process for developers building software with AI functionalities. He is also exploring the field of Agentic-AI through his tool, MTP (MTLLM), within the Jac programming language.",
        "linkedin": "https://linkedin.com/in/jayanaka-dantanarayana",
        "twitter": "https://x.com/JayanakaD",
        "website": "https://linkedin.com/in/jayanaka-dantanarayana"
    },
    {
        "name": "Logeeshan Velmanickam",
        "title": "Senior Lecturer, Electrical Engineering, University of Moratuwa",
        "image": "/assets/images/leadership_team/Logeeshan.png",
        "description": "Dr. Logeeshan Velamanikkam's primary research focuses on the intersection of AI and the Internet of Things (IoT), biomedical instrumentation, and smart sensor development. He has a keen interest in dielectrophoresis and its applications in biomedical devices, as well as advancements in renewable energy.",
        "linkedin": "https://linkedin.com/in/logeeshan-velmanickam-ph-d-b6727113b",
        "twitter": "https://x.com/LogeeshanV",
        "website": "https://linkedin.com/in/logeeshan-velmanickam-ph-d-b6727113b"
    },
    {
        "name": "Eldon Marks",
        "title": "Founding Director, V75 Inc. · Co-Founder, TrueSelph Inc.",
        "image": "/assets/images/leadership_team/Eldon.png",
        "description": "Eldon Marks is a tech entrepreneur and innovator dedicated to empowering Guyana's tech industry. After 13 years as a university lecturer and mentor, he founded the conversational AI company V75 Inc and its non-profit partner, NeXus Hub Inc, which provides industry-level upskilling and job placement for local youth.",
        "linkedin": "https://linkedin.com/in/eldonmarks",
        "twitter": "https://x.com/theeldonmarks",
        "website": "https://eldonmarks.com"
    },
    {
        "name": "Asim Salim",
        "title": "Head of Technology, BCS Technology",
        "image": "/assets/images/leadership_team/Asim.png",
        "description": "Asim is a technology consultant who has led multiple complex IT engagements delivering innovative solutions for global organizations. Asim led the product development of Zero Shot Bot which uses Jaseci at its core. Asim is currently the Head of Technology at BCS Technology, a leading global IT services provider.",
        "linkedin": "https://linkedin.com/in/asimsalim",
        "twitter": "",
        "website": "https://linkedin.com/in/asimsalim"
    }
];

glob AU_MILESTONES: list[dict] = [
    {
        "year": "2020",
        "description": "The concept of a new way of developing software in the AI era is conceived, and later described in a Forbes blog article.",
        "link": "https://www.forbes.com/sites/forbesbooksauthors/2021/05/18/whats-in-store-for-the-next-generation-of-ai-the-jaseci-perspective/",
        "linkText": "Forbes Article"
    },
    {
        "year": "2022",
        "description": "The idea has evolved and the first intellectual step in the journey of Jaseci and Jac is described.",
        "link": "https://arxiv.org/abs/2206.08434",
        "linkText": "The Philosophy of Jaseci and Jac"
    },
    {
        "year": "2023",
        "description": "The idea survives peer-review at Computer Architecture Letters.",
        "link": "https://arxiv.org/abs/2305.09864",
        "linkText": "The Jaseci Programming Paradigm and Runtime Stack"
    },
    {
        "year": "2024",
        "description": "The idea that AI should be a conventional code construct in the language is conjured and elucidated.",
        "link": "https://arxiv.org/abs/2405.08965v1",
        "linkText": "MTP: A Meaning-Typed Language Abstraction for AI"
    },
    {
        "year": "2025",
        "description": "Meaning-typed programming survives peer-review; “data-spatial” programming is rigorously redefined as “object-spatial” programming.",
        "link": "https://arxiv.org/abs/2503.15812",
        "linkText": "Object-Spatial Programming"
    },
    {
        "year": "2025",
        "description": "The notion of “scale-native programming” through language abstraction is rigorously defined, first described in the original 2022 paper.",
        "link": "https://arxiv.org/abs/2504.03109",
        "linkText": "Scale Native Programming"
    }
];

glob AU_TESTIMONIALS: list[dict] = [
    {
        "quote": "We are very excited that Jaseci solved our challenges of providing AI solutions for our customers, lowered cost and increased our development speed.",
        "author": "Richard Parhusip",
        "title": "Commercial Director",
        "company": "BCS Technology and BCS Consulting",
        "logo": "/assets/images/partners/bcs.png"
    },
    {
        "quote": "Jaseci is a new programming language and runtime system that has the potential to hide the complexity of backend systems for many AI practitioners and thus lowers the barrier of entry for general developers, leading to great improvement of developers' productivity.",
        "author": "Robert Hundt",
        "title": "Distinguished Engineer",
        "company": "Google",
        "logo": "/assets/images/partners/google.png"
    },
    {
        "quote": "I believe that Jaseci has the potential to provide solutions to some of the major pain points for enterprise AI transformation.",
        "author": "Judd Standage",
        "title": "Enterprise Solution Architect",
        "company": "Cognizant",
        "logo": "/assets/images/partners/cognizant.png"
    },
    {
        "quote": "The Jaseci open-source project is a great initiative that has the potential to be a game-changer in enabling the creation and deployment of software that leverages artificial intelligence and machine learning.",
        "author": "Krisztian Flautner",
        "title": "Director of Engineering",
        "company": "Cisco",
        "logo": "/assets/images/partners/cisco.png"
    }
];

def:pub LinkedInIcon() -> JsxElement {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>
    </svg>;
}

def:pub XIcon() -> JsxElement {
    return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.48 3.24H4.29L17.61 20.65z"/>
    </svg>;
}

def:pub ExternalIcon() -> JsxElement {
    return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
        <path d="M15 3h6v6"/>
        <path d="M10 14 21 3"/>
    </svg>;
}

def:pub QuoteIcon() -> JsxElement {
    return <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 7 4 8 7 8z"/>
        <path d="M14 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 7 4 8 7 8z"/>
    </svg>;
}

def:pub AboutPage() -> JsxElement {
    return <div className="home_page">
        <Navbar/>

        {#* HERO *#}
        <SectionReveal>
            <section className="home_section aboutus_hero">
                <p className="home_eyebrow">
                    <span className="home_accent">//</span> About Jaseci Labs
                </p>
                <h1 className="aboutus_heroH1">
                    A world where the pace of innovation is limited only by imagination — not infrastructure.
                </h1>
                <p className="aboutus_lead">
                    Our mission is to simplify the creation of scalable AI to accelerate a new wave of innovation.
                </p>
                <p className="aboutus_leadBody">
                    Jac is an end-to-end, open-source technology stack designed for the next generation of AI. It lets developers rapidly build and deploy robust, sophisticated AI products at scale. The project is stewarded by Jaseci Labs — a team of leading AI professors, PhD students, and industry experts.
                </p>
            </section>
        </SectionReveal>

        {#* JOURNEY (dark band) *#}
        <SectionReveal>
            <div className="sectionDark">
                <section className="home_section">
                    <p className="home_eyebrow">
                        <span className="home_accent">//</span> The research lineage
                    </p>
                    <h2 className="home_h2">The journey to Jac.</h2>
                    <p className="home_body">
                        Jac did not arrive fully-formed. It is the product of years of peer-reviewed research — each step building on the last.
                    </p>

                    <ol className="aboutus_timeline">
                        {for (i, m) in enumerate(AU_MILESTONES) {
                            <li key={str(i)} className="aboutus_milestone">
                                <span className="aboutus_milestoneYear">{m["year"]}</span>
                                <div className="aboutus_milestoneBody">
                                    <p className="aboutus_milestoneDesc">{m["description"]}</p>
                                    <a className="aboutus_milestoneLink" href={m["link"]} target="_blank" rel="noopener noreferrer">
                                        {m["linkText"]}
                                        <ExternalIcon/>
                                    </a>
                                </div>
                            </li>
                        }}
                    </ol>
                </section>
            </div>
        </SectionReveal>

        {#* LEADERSHIP *#}
        <SectionReveal>
            <section className="home_section">
                <h2 className="home_h2">The team behind Jac.</h2>

                <div className="aboutus_team">
                    {for (i, member) in enumerate(AU_TEAM) {
                        <article
                            key={member["name"]}
                            className={"aboutus_memberCard aboutus_memberReversed" if i % 2 != 0 else "aboutus_memberCard"}
                        >
                            <div className="aboutus_memberPhoto">
                                <img src={member["image"]} alt={member["name"]} loading="lazy"/>
                            </div>
                            <div className="aboutus_memberInfo">
                                <div className="aboutus_memberHead">
                                    <h3 className="aboutus_memberName">{member["name"]}</h3>
                                    <span className="aboutus_memberSocial">
                                        {if member["linkedin"] {
                                            <a href={member["linkedin"]} target="_blank" rel="noopener noreferrer" aria-label={(member["name"] as str) + " on LinkedIn"}>
                                                <LinkedInIcon/>
                                            </a>
                                        }}
                                        {if member["twitter"] {
                                            <a href={member["twitter"]} target="_blank" rel="noopener noreferrer" aria-label={(member["name"] as str) + " on X"}>
                                                <XIcon/>
                                            </a>
                                        }}
                                    </span>
                                </div>
                                <p className="aboutus_memberTitle">{member["title"]}</p>
                                <p className="aboutus_memberDesc">{member["description"]}</p>
                                {if member["website"] {
                                    <a className="aboutus_memberMore" href={member["website"]} target="_blank" rel="noopener noreferrer">
                                        <ExternalIcon/>
                                        More info
                                    </a>
                                }}
                            </div>
                        </article>
                    }}
                </div>
            </section>
        </SectionReveal>

        {#* TESTIMONIALS (dark band) *#}
        <SectionReveal>
            <div className="sectionDark">
                <section className="home_section">
                    <h2 className="home_h2">Developer excerpts</h2>

                    <div className="aboutus_testimonials">
                        {for t in AU_TESTIMONIALS {
                            <figure key={t["author"]} className="aboutus_quoteCard">
                                <span className="aboutus_quoteMark">
                                    <QuoteIcon/>
                                </span>
                                <blockquote className="aboutus_quoteText">
                                    “{t["quote"]}”
                                </blockquote>
                                <figcaption className="aboutus_quoteFoot">
                                    <span className="aboutus_quoteLogo">
                                        <img src={t["logo"]} alt={(t["company"] as str) + " logo"} loading="lazy"/>
                                    </span>
                                    <span>
                                        <span className="aboutus_quoteAuthor">{t["author"]}</span>
                                        <span className="aboutus_quoteRole">{t["title"]}</span>
                                        <span className="aboutus_quoteCompany">{t["company"]}</span>
                                    </span>
                                </figcaption>
                            </figure>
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
