import type { Metadata } from "next";
import styles from "../page.module.css";
import pp from "./privacy-policy.module.css";
import Navbar from "../components/Navbar";
import SectionReveal from "../components/SectionReveal";

export const metadata: Metadata = {
  title: "Privacy Policy · Jac",
  description:
    "How Jaseci Labs collects, uses, and protects information across the Jac website and open-source project.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>
      <Navbar />

      <SectionReveal>
        <section className={`${styles.section} ${pp.doc}`}>
          <p className={styles.eyebrow}>
            <span className={styles.accent}>//</span> Legal
          </p>
          <h1 className={pp.title}>Privacy Policy</h1>
          <p className={pp.updated}>Last updated: July 2026</p>

          <div className={pp.prose}>
            <p>
              Jaseci Labs (&ldquo;we&rdquo;, &ldquo;us&rdquo;) stewards the Jac
              programming language and this website. This policy explains what
              information we collect when you visit jaseci.org, how we use it,
              and the choices you have. Jac itself is free and open source
              software — using the language and toolchain locally does not send
              us your data.
            </p>

            <h2 className={pp.h2}>Information we collect</h2>
            <p>
              We collect only what we need to operate and improve the site:
            </p>
            <ul className={pp.list}>
              <li>
                <strong>Usage data</strong> — anonymised analytics such as pages
                visited, referring site, browser type, and approximate region,
                used to understand how the site is used.
              </li>
              <li>
                <strong>Information you provide</strong> — details you choose to
                share, for example when you contact us, subscribe to the
                newsletter, or join the community channels.
              </li>
            </ul>

            <h2 className={pp.h2}>How we use information</h2>
            <p>
              We use the information above to maintain and improve the website,
              respond to your enquiries, understand which content is useful, and
              keep the project and its community safe. We do not sell your
              personal information.
            </p>

            <h2 className={pp.h2}>Cookies and analytics</h2>
            <p>
              The site may use cookies and privacy-respecting analytics to
              measure aggregate traffic. You can block or delete cookies in your
              browser settings; the site remains functional without them.
            </p>

            <h2 className={pp.h2}>Third-party services</h2>
            <p>
              Some links and embeds point to third-party services such as
              GitHub, Discord, and our documentation and blog hosts. When you
              follow those links, the destination&rsquo;s own privacy policy
              applies. We encourage you to review them.
            </p>

            <h2 className={pp.h2}>Data protection</h2>
            <p>
              We apply reasonable technical and organisational measures to
              protect the information we hold against loss, misuse, and
              unauthorised access. No method of transmission or storage is
              completely secure, so we cannot guarantee absolute security.
            </p>

            <h2 className={pp.h2}>Your rights</h2>
            <p>
              Depending on where you live, you may have the right to access,
              correct, or delete personal information we hold about you, or to
              object to certain processing. To exercise any of these rights,
              contact us using the details below.
            </p>

            <h2 className={pp.h2}>Changes to this policy</h2>
            <p>
              We may update this policy from time to time. Material changes will
              be reflected here with a revised &ldquo;last updated&rdquo; date.
            </p>

            <h2 className={pp.h2}>Contact</h2>
            <p>
              Questions about this policy? Reach us at{" "}
              <a href="mailto:community@jaseci.org">community@jaseci.org</a>.
            </p>
          </div>
        </section>
      </SectionReveal>

      <SectionReveal>
        <footer className={styles.siteFooter}>
          <p className={styles.footerSimple}>
            © 2026 Jac contributors. Jac is free and open source software
            released under the MIT license. Made with ❤️ by Jaseci Labs.
          </p>
        </footer>
      </SectionReveal>
    </div>
  );
}
