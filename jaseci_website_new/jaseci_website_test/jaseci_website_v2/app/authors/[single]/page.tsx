import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSinglePage } from "@/lib/contentParser";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import MarkdownContent from "@/app/components/content/MarkdownContent";
import SectionReveal from "@/app/components/SectionReveal";
import styles from "@/app/page.module.css";
import content from "@/app/components/content/content.module.css";

type PageProps = {
  params: Promise<{ single: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { single } = await params;
  const author = getSinglePage("authors").find((item) => item.slug === single);
  if (!author) return { title: "Author · Jac" };

  return {
    title: `${author.frontmatter.title} · Jac`,
    description:
      author.frontmatter.description ?? author.content.slice(0, 120),
  };
}

export default async function AuthorSinglePage({ params }: PageProps) {
  const { single } = await params;
  const author = getSinglePage("authors").find((item) => item.slug === single);
  if (!author) notFound();

  return (
    <ContentPageShell
      eyebrow="Author"
      title={author.frontmatter.title}
      lead={author.frontmatter.description}
    >
      <SectionReveal>
        <section className={`${styles.section} ${content.bodySection}`}>
          {author.frontmatter.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              className={content.authorImage}
              src={author.frontmatter.image}
              alt={author.frontmatter.title}
            />
          ) : null}
          <MarkdownContent source={author.content} />
        </section>
      </SectionReveal>
    </ContentPageShell>
  );
}

export function generateStaticParams() {
  return getSinglePage("authors").map((author) => ({ single: author.slug }));
}
