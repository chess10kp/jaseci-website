import styles from "./WhyJac.module.css";

/* Why Jac — four pillars (Elixir-style "Why Elixir?"). Server component,
   no client JS. Definitional register: what the language is, not a pitch. */

type Pillar = { title: string; body: string };

const PILLARS: Pillar[] = [
  {
    title: "Expressive",
    body: "A Jac program makes complex systems observable and transparent. Object Spatial Programming abstracts object relationships into the language, allowing computation to be the fundamental building block that travels to data, when traditional programming languages couple objects with procedures that act on them.",
  },
  {
    title: "Productive",
    body: "Jac helps developers write concise code that focuses only on the problem itself. Databases, servers, and UIs are visible to the compiler, catching type errors across the full stack at compile time. No need to  maintain your own database, ORM, or install a web framework.",
  },
  {
    title: "Flexible",
    body: "Use the Python and JavaScript ecosystems, and target native machine code, and WebAssembly from one language, all while remaining a high-level language.",
  },
  {
    title: "Familiar",
    body: "Jac's Python-like syntax ensures there's a tiny learning curve, and developers can opt-in to OSP to get the full benefits of the language. On the browser, Jac adopts patterns adopted from React, the most popular web framework.",
  },
];

export default function WhyJac() {
  return (
    <section className={styles.section} aria-label="Why Jac">
      <header className={styles.head}>
        <h2 className={styles.headline}>Why Jac?</h2>
      </header>

      <div className={styles.grid}>
        {PILLARS.map((p, i) => (
          <article className={styles.card} key={i}>
            <h3 className={styles.title}>{p.title}</h3>
            <p className={styles.body}>{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
