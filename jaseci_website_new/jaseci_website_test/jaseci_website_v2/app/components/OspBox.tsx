import type { ReactNode } from "react";
import styles from "./OspBox.module.css";

/* Object-Spatial Programming — the one idea, the identity section.
   Text left, a node/edge/walker snippet right. The only section on
   the page that teaches; it earns the space. Ends in paper + docs. */

type Lang = "jac";

const KEYWORDS: Record<Lang, string> = {
  jac: "enum|def:pub|def:priv|def|import|from|node|edge|walker:pub|walker|has|can|with|entry|exit|cl|sv|glob|global|visit|report|del|return|if|else|elif|for|in|not|and|or|async|await|lambda|root|here|self|None|True|False|print|by|llm|Root|str|int|float|bool|list|dict",
};

const TOKEN_RE: Partial<Record<Lang, RegExp>> = {};
function tokenRe(lang: Lang): RegExp {
  if (!TOKEN_RE[lang]) {
    const kw = KEYWORDS[lang] ? `\\b(?:${KEYWORDS[lang]})\\b` : "(?!x)x";
    TOKEN_RE[lang] = new RegExp(
      `(#.*$)|("""(?:[^"\\\\]|\\\\.)*"""|"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(${kw})|(</?[A-Za-z][\\w.]*)`,
      "gm",
    );
  }
  return TOKEN_RE[lang]!;
}

function highlightLine(line: string, lang: Lang, key: number): ReactNode[] {
  const re = tokenRe(lang);
  re.lastIndex = 0;
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(line)) !== null) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const cls = m[1]
      ? styles.com
      : m[2]
        ? styles.str
        : m[3]
          ? styles.kw
          : styles.tag;
    out.push(
      <span key={`${key}-${i++}`} className={cls}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

const CODE = `# node  — an entity that lives on the graph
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

`;

const LINES = CODE.split("\n");

export default function OspBox() {
  return (
    <section className={styles.box} aria-label="Object-Spatial Programming">
      <div className={styles.grid}>
        {/* ── left: the idea ── */}
        <div className={styles.copy}>
          <h2 className={styles.headline}>
            Object-Spatial Programming is at the heart of Jac.
          </h2>
          <p className={styles.body}>
            OSP extends object-oriented
            programming with explicit relationships and mobile
            computation. Everything is a graph, and walkers define
            how computation interacts with node objects.
          </p>

          <div className={styles.links}>
            <a
              className={styles.link}
              href="https://arxiv.org/abs/2503.15812"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the paper
              <span className={styles.linkArrow} aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              className={styles.link}
              href="https://docs.jaseci.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the docs
              <span className={styles.linkArrow} aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>

        {/* ── right: the snippet ── */}
        <div className={styles.code}>
          <pre className={styles.pre}>
            {LINES.map((l, i) => (
              <div key={i} className={styles.ln}>
                <span className={styles.lnNum} aria-hidden="true">
                  {i + 1}
                </span>
                <span className={styles.lnText}>
                  {l ? highlightLine(l, "jac", i) : "\u00a0"}
                </span>
              </div>
            ))}
          </pre>
        </div>
      </div>
    </section>
  );
}
