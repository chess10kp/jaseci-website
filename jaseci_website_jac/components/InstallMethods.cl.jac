"""InstallMethods - tabbed install picker: method tabs, labeled command blocks,
notes, copy buttons. Classes: `installmethods` stem.
"""

glob IM_METHODS: list[dict] = [
    {
        "id": "installer",
        "label": "Installer",
        "recommended": True,
        "blocks": [{"label": "Install Jac:", "command": "curl -fsSL https://jaseci.org/install | bash"}],
        "note": ""
    },
    {
        "id": "homebrew",
        "label": "Homebrew",
        "recommended": False,
        "blocks": [{"label": "Install Jac:", "command": "brew tap jaseci-labs/jac\nbrew install jac"}],
        "note": ""
    },
    {
        "id": "docker",
        "label": "Docker",
        "recommended": False,
        "blocks": [{"label": "Install Jac:", "command": "docker pull jaseci/jaclang\ndocker run --rm -v \"$(pwd):/app\" -w /app jaseci/jaclang run main.jac"}],
        "note": ""
    },
    {
        "id": "aur",
        "label": "AUR",
        "recommended": False,
        "blocks": [{"label": "Install Jac:", "command": "paru -S jaclang"}],
        "note": "Community-maintained package for Arch Linux."
    }
];

def:pub CodePanel(command: str, copied: bool, copyLabel: str, onCopy: Callable[[], None]) -> JsxElement {
    copy_cls = "installmethods_copy installmethods_copyDone" if copied else "installmethods_copy";
    lines = command.split(chr(10));
    def handle_copy(e: MouseEvent) {
        onCopy();
    }
    return <div className="installmethods_codeBlock">
        <pre className="installmethods_pre">
            <code className="installmethods_code">
                {for (i, line) in enumerate(lines) {
                    <span key={str(i)} className="installmethods_line">
                        <span className="installmethods_prompt" aria-hidden="true">$</span>
                        {line}
                    </span>
                }}
            </code>
        </pre>
        <button
            type="button"
            className={copy_cls}
            onClick={handle_copy}
            aria-label={"Copied" if copied else copyLabel}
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
    </div>;
}

def:pub InstallMethods() -> JsxElement {
    has active: str = "installer";
    has copiedKey: str = "";

    async def do_copy(key: str, command: str) -> None;

    def select(id: str) {
        active = id;
    }

    method: dict = IM_METHODS[0];
    for m in IM_METHODS {
        if m["id"] == active {
            method = m;
        }
    }
    blocks: list[dict] = method["blocks"] as list[dict];
    note: str = method["note"] as str;
    mid: str = method["id"] as str;

    return <div className="installmethods_wrap">
        <div className="installmethods_tabs" role="tablist" aria-label="Installation methods">
            {for m in IM_METHODS {
                <button
                    key={m["id"]}
                    type="button"
                    role="tab"
                    aria-selected={m["id"] == active}
                    className={"installmethods_tab installmethods_tabActive" if m["id"] == active else "installmethods_tab"}
                    onClick={lambda -> None { select(m["id"] as str); }}
                >
                    {m["label"]}
                    {if m["recommended"] {
                        <span className="installmethods_badge">Recommended</span>
                    }}
                </button>
            }}
        </div>

        <div className="installmethods_panel" role="tabpanel">
            {for (i, block) in enumerate(blocks) {
                <div key={str(i)} className="installmethods_block">
                    <p className="installmethods_blockLabel">{block["label"]}</p>
                    <CodePanel
                        command={block["command"] as str}
                        copied={copiedKey == (mid + "-" + str(i))}
                        copyLabel={"Copy " + (block["label"] as str)}
                        onCopy={lambda -> None { do_copy(mid + "-" + str(i), block["command"] as str); }}
                    />
                </div>
            }}

            {if note {
                <p className="installmethods_note">{note}</p>
            }}

            <a className="installmethods_source" href="https://docs.jaseci.org/quick-guide/install/" target="_blank" rel="noopener noreferrer">
                View full install docs
            </a>
        </div>
    </div>;
}
