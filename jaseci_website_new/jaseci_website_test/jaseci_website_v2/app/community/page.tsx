import type { Metadata } from "next";
import Link from "next/link";
import {
  FaDiscord,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaNewspaper,
} from "react-icons/fa";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import SectionReveal from "@/app/components/SectionReveal";
import styles from "@/app/page.module.css";
import content from "@/app/components/content/content.module.css";

export const metadata: Metadata = {
  title: "Community · Jac",
  description:
    "Connect with the Jac and Jaseci community on Discord, GitHub, LinkedIn, and more.",
};

const CHANNELS = [
  {
    icon: FaDiscord,
    title: "Discord",
    description: "Jump into the conversation and get help from the community.",
    href: "https://discord.gg/SJydGR9hrQ",
    cta: "Visit Discord",
  },
  {
    icon: FaGithub,
    title: "GitHub",
    description: "Have an idea or found a bug? Help us improve Jac.",
    href: "https://github.com/jaseci-labs/jaseci",
    cta: "Visit GitHub",
  },
  {
    icon: FaLinkedin,
    title: "LinkedIn",
    description: "Follow our journey and connect with the team professionally.",
    href: "https://www.linkedin.com/company/jaseci-labs/",
    cta: "Visit LinkedIn",
  },
  {
    icon: FaNewspaper,
    title: "Newsletter",
    description:
      "Read our biweekly newsletter for the latest updates and insights.",
    href: "https://newsletter.jaseci.org/",
    cta: "Visit Newsletter",
  },
] as const;

export default function CommunityPage() {
  return (
    <ContentPageShell
      eyebrow="Community"
      title="Build the future of AI with us."
      lead="Whether you're shipping your first Jac program, researching what's next, or exploring the stack — this is your hub to connect, learn, and contribute."
    >
      <SectionReveal>
        <section className={`${styles.section} ${content.bodySection}`}>
          <p className={styles.eyebrow}>
            <span className={styles.accent}>//</span> Connect & discuss
          </p>
          <h2 className={styles.h2}>Where the community gathers.</h2>

          <div className={content.cardGrid}>
            {CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <article key={channel.title} className={content.channelCard}>
                  <Icon className={content.channelIcon} size={24} aria-hidden />
                  <h3 className={content.channelTitle}>{channel.title}</h3>
                  <p className={content.channelDesc}>{channel.description}</p>
                  <Link
                    className={content.channelCta}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {channel.cta}
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      </SectionReveal>

      <SectionReveal>
        <div className="sectionDark">
          <section className={`${styles.section} ${content.bodySection}`}>
            <p className={styles.eyebrow}>
              <span className={styles.accent}>//</span> Get in touch
            </p>
            <h2 className={styles.h2}>Have a question or feedback?</h2>
            <p className={content.bodyCopy}>
              For general inquiries, partnership opportunities, or feedback about
              the community itself, reach out directly.
            </p>
            <Link
              className={content.channelCta}
              href="mailto:community@jaseci.org"
              style={{ marginTop: "24px" }}
            >
              <FaEnvelope aria-hidden />
              Send email
            </Link>
          </section>
        </div>
      </SectionReveal>
    </ContentPageShell>
  );
}
