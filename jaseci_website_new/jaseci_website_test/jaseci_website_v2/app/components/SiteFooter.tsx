import SectionReveal from "./SectionReveal";
import Navbar from "./Navbar";
import styles from "../page.module.css";

export default function SiteFooter() {
  return (
    <SectionReveal>
      <footer className={styles.siteFooter}>
        <p className={styles.footerSimple}>
          © 2026 Jac contributors. Jac is free and open source software released
          under the MIT license. Made with ❤️ by Jaseci Labs.
        </p>
      </footer>
    </SectionReveal>
  );
}
