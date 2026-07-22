"use client";

import { useState, type ReactNode } from "react";
import styles from "./HeroCode.module.css";

/* ───────────────────────────────────────────────
   HeroCode — the hero's other half: a copyable Jac
   source block. One snippet shows the core idea of
   Object-Spatial Programming: a grid where each cell
   is a node, orthogonal neighbors are linked with
   undirected edges, and a walker flood-fills every
   connected cell of the starting color — stopping
   cleanly at walls of a different color.
   Copy grabs the source.
   ─────────────────────────────────────────────── */

const CODE = `node Cell { has color: str; }

walker FloodFill {
    has old: str;
    has new: str;
    can fill with Cell entry {
        if here.color == self.old {
            here.color = self.new;
            visit [-->];   # recurse into every neighbor
        }
    }
}

with entry {
    map = [".#.", "...", ".#."];
    g = [[Cell(color=c) for c in row] for row in map];
    for r in range(3) {
        for c in range(3) {
            if c < 2 { g[r][c] <++> g[r][c + 1]; }
            if r < 2 { g[r][c] <++> g[r + 1][c]; }
        }
    }
    g[0][0] spawn FloodFill(old=".", new="o");
    for row in g { print("".join(c.color for c in row)); }
}
`;

/* ── per-line tokenizer — comment / string / keyword ─────────────────── */

const JAC_KW =
  "obj|node|edge|walker|has|can|with|entry|exit|root|here|self|" +
  "def:pub|def:priv|import|from|glob|global|visit|report|del|" +
  "return|if|else|elif|for|in|not|and|or|async|await|lambda|by|sem|llm|spawn|" +
  "True|False|None|" +
  /* type annotations */
  "str|int|float|bool|list|dict|tuple|set|any";

const JAC_TOKEN_RE = new RegExp(
  `(#.*$)|` +
  `("(?:[^"\\\\]|\\\\.)*")|` +
  `('(?:[^'\\\\]|\\\\.)*')|` +
  `(\\b(?:${JAC_KW})\\b)`,
  "gm",
);

function highlightLine(line: string, key: number) {
  const re = JAC_TOKEN_RE;
  re.lastIndex = 0;
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(line)) !== null) {
    if (m.index > last) out.push(line.slice(last, m.index));
    let cls = "";
    if (m[1]) cls = styles.com;       // # comment
    else if (m[2] || m[3]) cls = styles.str; // string
    else if (m[4]) cls = styles.kw;    // keyword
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

const LINES = CODE.split("\n");

export default function HeroCode() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked — leave state untouched */
    }
  };

  return (
    <div className={styles.box}>
      <div className={styles.codeBlock}>
        <pre className={styles.pre}>
          <code className={styles.code}>
            {LINES.map((line, i) => (
              <span key={i} className={styles.line}>
                {line ? highlightLine(line, i) : "\u00a0"}
              </span>
            ))}
          </code>
        </pre>
        <button
          type="button"
          className={`${styles.copy} ${copied ? styles.copyDone : ""}`}
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy code"}
        >
          {copied ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 8.25V6a2.25 2.25 0 0 0-2.25-2.25H6A2.25 2.25 0 0 0 3.75 6v8.25A2.25 2.25 0 0 0 6 16.5h2.25m8.25-8.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-7.5A2.25 2.25 0 0 1 8.25 18v-1.5m8.25-8.25h-6a2.25 2.25 0 0 0-2.25 2.25v6"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
