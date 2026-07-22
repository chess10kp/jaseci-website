import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import config from "@/config/config.json";
import { getRegularPage, getSinglePage } from "@/lib/contentParser";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import MarkdownContent from "@/app/components/content/MarkdownContent";
import PostSingle from "@/app/components/content/PostSingle";
import SectionReveal from "@/app/components/SectionReveal";
import styles from "@/app/page.module.css";
import content from "@/app/components/content/content.module.css";

type PageProps = {
  params: Promise<{ regular: string }>;
};

function isPostSlug(slug: string) {
  return getSinglePage(config.settings.blog_folder).some(
    (post) => post.slug === slug,
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { regular } = await params;
  const page = getRegularPage(regular);
  if (page.frontmatter.layout === "404") {
    return { title: "Not found · Jac" };
  }

  return {
    title: `${page.frontmatter.title} · Jac`,
    description:
      page.frontmatter.description ?? page.content.slice(0, 120),
  };
}

function ContactForm() {
  return (
    <form className={content.form} method="POST" action={config.params.contact_form_action}>
      <div className={content.field}>
        <label className={content.label} htmlFor="name">
          Name
        </label>
        <input className={content.input} id="name" name="name" type="text" required />
      </div>
      <div className={content.field}>
        <label className={content.label} htmlFor="email">
          Email
        </label>
        <input className={content.input} id="email" name="email" type="email" required />
      </div>
      <div className={content.field}>
        <label className={content.label} htmlFor="subject">
          Subject
        </label>
        <input className={content.input} id="subject" name="subject" type="text" required />
      </div>
      <div className={content.field}>
        <label className={content.label} htmlFor="message">
          Message
        </label>
        <textarea className={content.textarea} id="message" name="message" required />
      </div>
      <button className={content.submitBtn} type="submit">
        Submit
      </button>
    </form>
  );
}

export default async function RegularPage({ params }: PageProps) {
  const { regular } = await params;
  const page = getRegularPage(regular);

  if (page.frontmatter.layout === "404") {
    notFound();
  }

  const authors = getSinglePage("authors");
  const isPost = isPostSlug(regular);
  const layout = page.frontmatter.layout;

  return (
    <ContentPageShell
      eyebrow={isPost ? "Article" : "Page"}
      title={page.frontmatter.title}
      lead={page.frontmatter.description}
    >
      <SectionReveal>
        <section className={`${styles.section} ${content.bodySection}`}>
          {isPost ? (
            <PostSingle post={page} authors={authors} />
          ) : layout === "contact" ? (
            <ContactForm />
          ) : layout === "about" && page.frontmatter.image ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={content.postImage}
                src={page.frontmatter.image}
                alt={page.frontmatter.title}
                style={{ borderRadius: "12px", marginBottom: "24px" }}
              />
              <MarkdownContent source={page.content} />
              {page.frontmatter.social ? (
                <div style={{ marginTop: "24px", display: "flex", gap: "16px" }}>
                  {Object.entries(page.frontmatter.social).map(([network, url]) => (
                    <Link key={network} href={url} target="_blank" rel="noopener noreferrer">
                      {network}
                    </Link>
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <MarkdownContent source={page.content} />
          )}
        </section>
      </SectionReveal>
    </ContentPageShell>
  );
}

export function generateStaticParams() {
  const posts = getSinglePage(config.settings.blog_folder);
  const regularPages = getSinglePage(".");
  const all = [...regularPages, ...posts];

  return all.map((item) => ({ regular: item.slug }));
}
