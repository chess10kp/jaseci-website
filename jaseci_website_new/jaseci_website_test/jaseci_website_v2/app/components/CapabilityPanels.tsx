import type { ReactNode } from "react";
import styles from "./CapabilityPanels.module.css";

/* The payoff box: Object-Spatial Programming turns three glued-together
   framework concerns — a route, an LLM call, a database write — into one
   walker. walker:pub is the endpoint, by llm() is the AI, node + root ++>
   is the persistence. One file. */

type Lang = "jac";

const KEYWORDS: Record<Lang, string> = {
  jac: "enum|def:pub|def:priv|def|import|from|node|walker:pub|walker|has|can|with|entry|exit|cl|sv|glob|global|visit|report|del|return|if|else|elif|for|in|not|and|or|async|await|lambda|root|here|self|None|True|False|print|by|llm",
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

function CodePane({
  code,
  filename,
}: {
  code: string;
  filename: string;
}) {
  const lines = code.replace(/^\n/, "").replace(/\n$/, "").split("\n");
  return (
    <div className={styles.win}>
      <div className={styles.chrome}>
        <div className={styles.lights} aria-hidden="true">
          <i className={styles.light} />
          <i className={styles.light} />
          <i className={styles.light} />
        </div>
        <div className={styles.title}>{filename}</div>
      </div>
      <pre className={styles.code}>
        {lines.map((l, i) => (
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
  );
}

/* The same single file yields three things a traditional stack assembles
   from separate frameworks. The rail makes the unification visible. */
function FlowVisual() {
  return (
    <div className={styles.diagram} aria-hidden="true">
      <div className={styles.pipe}>
        <div className={styles.stage}>
          <div className={`${styles.card} ${styles.cardAccent}`}>
            <span className={styles.lbl}>public walker → rest route</span>
            <code className={styles.code2}>walker:pub triage</code>
            <span className={styles.meta}>POST /walker/triage · Swagger at /docs</span>
          </div>
        </div>
        <div className={styles.stage}>
          <div className={`${styles.card}`}>
            <span className={styles.lbl}>llm call → typed value</span>
            <code className={styles.code2}>assess(text) → Priority</code>
            <span className={styles.meta}>string in, enum out · no prompt scaffolding</span>
          </div>
        </div>
        <div className={styles.stage}>
          <div className={`${styles.card}`}>
            <span className={styles.lbl}>node → this user&apos;s graph</span>
            <code className={styles.code2}>root ++&gt; Ticket</code>
            <span className={styles.meta}>persisted · per-user isolated graph</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const UNIFIED_CODE = `# a typed return shape drives the model's output
enum Priority { LOW, MEDIUM, HIGH, URGENT }

# an entity that lives on the graph
node Ticket {
    has text: str;
    has priority: Priority;
}

# the function body is delegated to a language model
def assess(t: str) -> Priority by llm();

# mark it public and it becomes a REST route
walker:pub triage {
    has text: str;
    can file with Root entry {
        t = Ticket(text=self.text, priority=assess(self.text));
        root ++> t;
        report {"id": jid(t), "rank": t.priority};
    }
}`;

export default function CapabilityPanels() {
  return (
    <div className={styles.box} aria-label="One walker, three concerns">
      {/* ── left: the idea ── */}
      <div className={styles.copy}>
        <div className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>One file · One walker</span>
        </div>
      </div>

      {/* ── right: the code + what it yields ── */}
      <div className={styles.visual}>
        <CodePane code={UNIFIED_CODE} filename="triage.jac" />
        <FlowVisual />
      </div>
    </div>
  );
}
