"""Shared Jac/Python/JSX syntax highlighter.

Mirrors the per-line tokenizer duplicated across the original code components
(HeroCode, OspBox, CapabilityPanels, UseCases, CodeCompare). One universal
regex paints, in priority order: comment, string, keyword, JSX tag. Group ->
class: 1=com, 2=str, 3=kw, 4=tag. Class names are namespaced with the caller's
CSS stem so `.com/.str/.kw/.tag` resolve to that module's rules.

`highlight_line` returns a list of plain strings and <span> elements suitable
for direct rendering inside a JSX slot: `{highlight_line(line, KW, "ospbox", i)}`.
"""

def build_token_re(kw: str) -> any {
    bs: str = chr(92);
    bs2: str = bs + bs;   # a literal backslash inside a regex char-class needs escaping
    comment: str = "(#.*$|//.*$)";
    dq3: str = '"""(?:[^"' + bs2 + ']|' + bs2 + '.)*"""';
    dq: str = '"(?:[^"' + bs2 + ']|' + bs2 + '.)*"';
    sq: str = "'(?:[^'" + bs2 + "]|" + bs2 + ".)*'";
    bt: str = "`(?:[^`" + bs2 + "]|" + bs2 + ".)*`";
    string_grp: str = "(" + dq3 + "|" + dq + "|" + sq + "|" + bt + ")";
    kw_grp: str = "((?!x)x)";
    if kw {
        kw_grp = "(" + bs + "b(?:" + kw + ")" + bs + "b)";
    }
    tag_grp: str = "(</?[A-Za-z][" + bs + "w.]*)";
    pattern: str = comment + "|" + string_grp + "|" + kw_grp + "|" + tag_grp;
    return new(RegExp, pattern, "gm");  # jac:ignore[E1053]
}

def:pub highlight_line(line: str, kw: str, stem: str, key: int) -> list {
    re: any = build_token_re(kw);
    out: list = [];
    last: int = 0;
    i: int = 0;
    m: any = re.exec(line);
    while m {
        idx: int = m.index as int;
        if idx > last {
            out.append(line[last:idx]);
        }
        cls: str = stem + "_tag";
        if m[1] {
            cls = stem + "_com";
        } elif m[2] {
            cls = stem + "_str";
        } elif m[3] {
            cls = stem + "_kw";
        }
        out.append(<span key={str(key) + "-" + str(i)} className={cls}>{m[0]}</span>);
        i = i + 1;
        last = idx + (m[0].length as int);
        m = re.exec(line);
    }
    if last < len(line) {
        out.append(line[last:]);
    }
    return out;
}
