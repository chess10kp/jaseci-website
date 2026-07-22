"""InstallBox - hero get-started block: one command that proves the toolchain
is real, plus a copy button and a docs link. Classes: `installbox` stem.
"""

glob INSTALL_CMD: str = "curl -fsSL https://jaseci.org/install | bash";

def:pub InstallBox() -> JsxElement {
    has copied: bool = False;

    async def copy() -> None;

    copy_cls = "installbox_copy installbox_copyDone" if copied else "installbox_copy";

    return <div className="installbox_box">
        <div className="installbox_codeBlock">
            <pre className="installbox_pre">
                <code className="installbox_code">
                    <span className="installbox_line">
                        <span className="installbox_prompt" aria-hidden="true">$</span>
                        {INSTALL_CMD}
                    </span>
                </code>
            </pre>
            <button
                type="button"
                className={copy_cls}
                onClick={copy}
                aria-label={"Copied" if copied else "Copy install commands"}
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

        <a
            className="installbox_source"
            href="https://docs.jaseci.org/quick-guide/"
            target="_blank"
            rel="noopener noreferrer"
        >
            View install docs
        </a>
    </div>;
}
