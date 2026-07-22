"""Object-Spatial Programming - the identity section: idea on the left, a
node/edge/walker snippet (with line numbers) on the right. Classes: `ospbox`.
"""

import from .highlight { highlight_line }

glob OSP_KW: str =
    "enum|def:pub|def:priv|def|import|from|node|edge|walker:pub|walker|has|can|"
    + "with|entry|exit|cl|sv|glob|global|visit|report|del|return|if|else|elif|"
    + "for|in|not|and|or|async|await|lambda|root|here|self|None|True|False|print|"
    + "by|llm|Root|str|int|float|bool|list|dict";

glob OSP_CODE: str =
"""# node  — an entity that lives on the graph
node Person {
    has name: str;
}

# edge  — a typed relationship between nodes
edge Knows {
    has since: int;
}

# walker — a procedure that traverses the graph
walker list_friends {
    can start with Root entry {
        visit [-->];
    }
    can greet with Person entry {
        report here.name;
    }
}

with entry {
  p = Person(name="Jac");
  p.greet();
}

""";

glob OSP_NBSP: str = chr(160);

def:pub OspBox() -> JsxElement {
    lines = OSP_CODE.split(chr(10));
    return <section className="ospbox_box" aria-label="Object-Spatial Programming">
        <div className="ospbox_grid">
            {#* left: the idea *#}
            <div className="ospbox_copy">
                <h2 className="ospbox_headline">
                    Object-Spatial Programming is at the heart of Jac.
                </h2>
                <p className="ospbox_body">
                    OSP extends object-oriented programming with explicit relationships and mobile computation. Everything is a graph, and walkers define how computation interacts with node objects.
                </p>

                <div className="ospbox_links">
                    <a className="ospbox_link" href="https://arxiv.org/abs/2503.15812" target="_blank" rel="noopener noreferrer">
                        Read the paper
                        <span className="ospbox_linkArrow" aria-hidden="true">↗</span>
                    </a>
                    <a className="ospbox_link" href="https://docs.jaseci.org/" target="_blank" rel="noopener noreferrer">
                        Read the docs
                        <span className="ospbox_linkArrow" aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>

            {#* right: the snippet *#}
            <div className="ospbox_code">
                <pre className="ospbox_pre">
                    {for (i, l) in enumerate(lines) {
                        <div key={str(i)} className="ospbox_ln">
                            <span className="ospbox_lnNum" aria-hidden="true">{str(i + 1)}</span>
                            <span className="ospbox_lnText">
                                {highlight_line(l, OSP_KW, "ospbox", i) if l else OSP_NBSP}
                            </span>
                        </div>
                    }}
                </pre>
            </div>
        </div>
    </section>;
}
