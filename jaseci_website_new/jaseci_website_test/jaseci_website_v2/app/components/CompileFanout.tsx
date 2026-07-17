import styles from "./CompileFanout.module.css";

/* The hero's visual anchor: a real main.jac program, with the compiler fanning
   the *same source* out to three targets. Code is the argument (spec §3); the
   fan-out makes "portable" literal (spec §1). Full SVG for the wiring so the
   connectors, arrowheads and the pulses travelling down each branch stay crisp. */

const TARGETS = [
  { cx: 83, label: "Python bytecode", sub: "full PyPI" },
  { cx: 260, label: "JavaScript", sub: "full npm" },
  { cx: 437, label: "native code", sub: "C-ABI" },
];

// compiler bottom-centre → each target top-centre
const BRANCH = [
  "M260 82 C260 140 83 150 83 214",
  "M260 82 L260 214",
  "M260 82 C260 140 437 150 437 214",
];

// main.jac — short, real, and it's literally the source that compiles below
const CODE = [
  [
    { t: "node", c: "kw" },
    { t: " " },
    { t: "Task", c: "tag" },
    { t: " {" },
  ],
  [
    { t: "    " },
    { t: "has", c: "kw" },
    { t: " title: " },
    { t: "str", c: "tag" },
    { t: ";" },
  ],
  [{ t: "}" }],
  [],
  [
    { t: "with", c: "kw" },
    { t: " " },
    { t: "entry", c: "kw" },
    { t: " {" },
  ],
  [
    { t: "    " },
    { t: "root", c: "kw" },
    { t: " ++> " },
    { t: "Task", c: "tag" },
    { t: "(title=" },
    { t: '"Ship v1"', c: "str" },
    { t: ");" },
  ],
  [{ t: "}" }],
];

export default function CompileFanout() {
  return (
    <div className={styles.fan} aria-label="A main.jac program compiled to three targets">
      {/* real code — the one source */}
      <div className={styles.win}>
        <div className={styles.chrome}>
          <div className={styles.lights} aria-hidden="true">
            <i className={styles.light} />
            <i className={styles.light} />
            <i className={styles.light} />
          </div>
          <span className={styles.title}>main.jac</span>
        </div>
        <pre className={styles.code}>
          {CODE.map((line, i) => (
            <div className={styles.ln} key={i}>
              <span className={styles.lnNum} aria-hidden="true">
                {i + 1}
              </span>
              <span className={styles.lnText}>
                {line.length
                  ? line.map((tok, j) =>
                      tok.c ? (
                        <span key={j} className={styles[tok.c]}>
                          {tok.t}
                        </span>
                      ) : (
                        <span key={j}>{tok.t}</span>
                      ),
                    )
                  : " "}
              </span>
            </div>
          ))}
        </pre>
      </div>

      {/* compiler fan-out — same source, three targets */}
      <svg
        className={styles.svg}
        viewBox="0 0 520 284"
        role="img"
        aria-labelledby="fanout-title"
      >
        <title id="fanout-title">
          main.jac compiled to Python, JavaScript and native machine code
        </title>

        <g className={styles.wire} fill="none">
          <line x1="260" y1="0" x2="260" y2="22" />
          {BRANCH.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>

        {BRANCH.map((d, i) => (
          <circle key={i} className={styles.pulse} r="4">
            <animateMotion
              dur="1.9s"
              begin={`${i * 0.35}s`}
              repeatCount="indefinite"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="linear"
              path={d}
            />
          </circle>
        ))}

        {/* compiler */}
        <g className={styles.compiler}>
          <rect x="182" y="22" width="156" height="60" rx="2" />
          <text x="260" y="58" textAnchor="middle" className={styles.compilerText}>
            JAC COMPILER
          </text>
        </g>

        {/* targets */}
        {TARGETS.map((t) => (
          <g key={t.label} className={styles.target}>
            <rect x={t.cx - 78} y="214" width="156" height="58" rx="2" />
            <rect
              className={styles.targetBar}
              x={t.cx - 78}
              y="214"
              width="4"
              height="58"
            />
            <text x={t.cx} y="240" textAnchor="middle" className={styles.targetLabel}>
              {t.label}
            </text>
            <text x={t.cx} y="258" textAnchor="middle" className={styles.targetSub}>
              {t.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
