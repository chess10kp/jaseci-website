"use client";

import { useState } from "react";
import styles from "./InstallMethods.module.css";

/* ───────────────────────────────────────────────
   InstallMethods — tabbed install picker in the
   style of Mojo's getting-started docs: intro,
   method tabs, labeled command blocks, notes.
   ─────────────────────────────────────────────── */

type CodeBlock = {
  label: string;
  command: string;
};

type Method = {
  id: string;
  label: string;
  recommended?: boolean;
  blocks: CodeBlock[];
  note?: string;
};

const METHODS: Method[] = [
  {
    id: "installer",
    label: "Installer",
    recommended: true,
    blocks: [
      {
        label: "Install Jac:",
        command: "curl -fsSL https://jaseci.org/install | bash",
      },
    ],
  },
  {
    id: "homebrew",
    label: "Homebrew",
    blocks: [
      {
        label: "Install Jac:",
        command: "brew tap jaseci-labs/jac\nbrew install jac",
      },
    ],
  },
  {
    id: "docker",
    label: "Docker",
    blocks: [
      {
        label: "Install Jac:",
        command:
          'docker pull jaseci/jaclang\ndocker run --rm -v "$(pwd):/app" -w /app jaseci/jaclang run main.jac',
      },
    ],
  },
  {
    id: "aur",
    label: "AUR",
    blocks: [
      {
        label: "Install Jac:",
        command: "paru -S jaclang",
      },
    ],
    note: "Community-maintained package for Arch Linux.",
  },
];

function CodePanel({
  command,
  onCopy,
  copied,
  copyLabel,
}: {
  command: string;
  onCopy: () => void;
  copied: boolean;
  copyLabel: string;
}) {
  return (
    <div className={styles.codeBlock}>
      <pre className={styles.pre}>
        <code className={styles.code}>
          {command.split("\n").map((line) => (
            <span key={line} className={styles.line}>
              <span className={styles.prompt} aria-hidden="true">
                $
              </span>
              {line}
            </span>
          ))}
        </code>
      </pre>
      <button
        type="button"
        className={`${styles.copy} ${copied ? styles.copyDone : ""}`}
        onClick={onCopy}
        aria-label={copied ? "Copied" : copyLabel}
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
  );
}

export default function InstallMethods() {
  const [active, setActive] = useState(METHODS[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const method = METHODS.find((m) => m.id === active) ?? METHODS[0];

  const copy = async (key: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      /* clipboard blocked — leave state untouched */
    }
  };

  return (
    <div className={styles.wrap}>
      <div
        className={styles.tabs}
        role="tablist"
        aria-label="Installation methods"
      >
        {METHODS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === active}
            className={`${styles.tab} ${m.id === active ? styles.tabActive : ""}`}
            onClick={() => setActive(m.id)}
          >
            {m.label}
            {m.recommended ? (
              <span className={styles.badge}>Recommended</span>
            ) : null}
          </button>
        ))}
      </div>

      <div className={styles.panel} role="tabpanel">
        {method.blocks.map((block, i) => {
          const key = `${method.id}-${i}`;
          return (
            <div key={key} className={styles.block}>
              <p className={styles.blockLabel}>{block.label}</p>
              <CodePanel
                command={block.command}
                copied={copiedKey === key}
                copyLabel={`Copy ${block.label.replace(/:$/, "").toLowerCase()}`}
                onCopy={() => copy(key, block.command)}
              />
            </div>
          );
        })}

        {method.note ? <p className={styles.note}>{method.note}</p> : null}

        <a
          className={styles.source}
          href="https://docs.jaseci.org/quick-guide/install/"
          target="_blank"
          rel="noopener noreferrer"
        >
          View full install docs
        </a>
      </div>
    </div>
  );
}
