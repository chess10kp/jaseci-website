import styles from "./GraphIdea.module.css";

/* Flagship graphic: root → Task nodes, with a walker that visibly hops the
   edges. Makes "your data is a graph" literal — solid nodes, live edges, a
   traversing walker, not a thin wireframe. */

const TASKS = [
  { y: 40, title: "'Buy milk'" },
  { y: 139, title: "'Ship v1'" },
  { y: 238, title: "'Call Sam'" },
];

// root centre → each task's left edge
const EDGES = [
  "M150 170 L360 71",
  "M150 170 L360 170",
  "M150 170 L360 269",
];

// walker route: out to a task, back to root, on to the next — looping
const WALKER_PATH =
  "M150 170 L360 71 L150 170 L360 170 L150 170 L360 269 L150 170";

export default function GraphIdea() {
  return (
    <div className={styles.stage} aria-label="Jac data graph">
      <svg
        className={styles.svg}
        viewBox="0 0 560 320"
        role="img"
        aria-labelledby="graph-title"
      >
        <title id="graph-title">
          root connected to Task nodes, traversed by a walker
        </title>

        {/* base edges */}
        <g className={styles.edges} fill="none">
          {EDGES.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {/* live orange flow riding the same edges */}
        <g className={styles.flow} fill="none">
          {EDGES.map((d, i) => (
            <path key={i} d={d} style={{ animationDelay: `${i * -0.4}s` }} />
          ))}
        </g>

        {/* task cards */}
        {TASKS.map((t, i) => (
          <g key={t.title} className={styles.task} style={{ animationDelay: `${i * 2}s` }}>
            <rect x="360" y={t.y} width="182" height="62" rx="2" />
            <circle className={styles.taskDot} cx="382" cy={t.y + 31} r="4" />
            <text x="404" y={t.y + 26} className={styles.taskKind}>
              TASK
            </text>
            <text x="404" y={t.y + 45} className={styles.taskTitle}>
              {t.title}
            </text>
          </g>
        ))}

        {/* root — solid node with a pulsing ring */}
        <circle className={styles.rootPulse} cx="150" cy="170" r="42" />
        <g className={styles.root}>
          <circle cx="150" cy="170" r="42" />
          <text x="150" y="176" textAnchor="middle">
            root
          </text>
        </g>

        {/* walker — glowing token that hops the edges */}
        <g className={styles.walker}>
          <circle className={styles.walkerGlow} r="13" />
          <circle className={styles.walkerCore} r="7" />
          <animateMotion
            dur="6s"
            repeatCount="indefinite"
            calcMode="linear"
            path={WALKER_PATH}
          />
        </g>
        <g className={styles.walkerTag}>
          <rect x="82" y="248" width="112" height="40" rx="2" />
          <text x="94" y="266" className={styles.walkerTagKind}>
            WALKER
          </text>
          <text x="94" y="281" className={styles.walkerTagName}>
            list_tasks
          </text>
        </g>
      </svg>
    </div>
  );
}
