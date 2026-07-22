"""HeroCode - the hero's other half: a copyable, syntax-highlighted Jac source
block showing OSP: nodes, edges, walkers, and graph traversal. Classes: `herocode` stem.
"""

import from .highlight { highlight_line }

glob HERO_CODE: str =
"""
node Page { has url: str; }
edge Links;

walker crawl {
    can start with Root entry { visit [-->]; }
    can visit with Page entry { report here.url; }
}

with entry {
    home = root ++> Page(url="/");
    home +>:Links:+> Page(url="/docs");
    home +>:Links:+> Page(url="/blog");
    root spawn crawl();
}
""";

glob HERO_KW: str =
    "node|edge|walker|has|can|with|entry|exit|root|here|self|"
    + "import|from|glob|global|visit|report|del|disengage|spawn|"
    + "if|else|elif|for|in|not|and|or|async|await|lambda|"
    + "True|False|None|Root|"
    + "str|int|float|bool|list|dict";

glob NBSP: str = chr(160);

def:pub HeroCode() -> JsxElement {
    has copied: bool = False;

    async def copy() -> None;

    copy_cls = "herocode_copy herocode_copyDone" if copied else "herocode_copy";
    lines = HERO_CODE.split(chr(10));

    return <div className="herocode_box">
        <div className="herocode_codeBlock">
            <pre className="herocode_pre">
                <code className="herocode_code">
                    {for (i, line) in enumerate(lines) {
                        <span key={str(i)} className="herocode_line">
                            {highlight_line(line, HERO_KW, "herocode", i) if line else NBSP}
                        </span>
                    }}
                </code>
            </pre>
            <button
                type="button"
                className={copy_cls}
                onClick={copy}
                aria-label={"Copied" if copied else "Copy code"}
            >
                {if copied {
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" clipRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z"/>
                    </svg>
                } else {
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 8.25V6a2.25 2.25 0 0 0-2.25-2.25H6A2.25 2.25 0 0 0 3.75 6v8.25A2.25 2.25 0 0 0 6 16.5h2.25m8.25-8.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-7.5A2.25 2.25 0 0 1 8.25 18v-1.5m8.25-8.25h-6a2.25 2.25 0 0 0-2.25 2.25v6"/>
                    </svg>
                }}
            </button>
        </div>
    </div>;
}
