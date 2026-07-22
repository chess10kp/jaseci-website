import type { Metadata } from "next";
import config from "@/config/config.json";
import { getSinglePage } from "@/lib/contentParser";
import { getTaxonomy } from "@/lib/taxonomyParser";
import { humanize, slugify } from "@/lib/utils/textConverter";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import PostList from "@/app/components/content/PostList";
import SectionReveal from "@/app/components/SectionReveal";
import styles from "@/app/page.module.css";
import content from "@/app/components/content/content.module.css";

type PageProps = {
  params: Promise<{ tag: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `${humanize(tag)} · Tags · Jac`,
  };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const posts = getSinglePage(config.settings.blog_folder);
  const authors = getSinglePage("authors");
  const filtered = posts.filter((post) =>
    (post.frontmatter.tags ?? []).some((item) => slugify(item) === tag),
  );

  return (
    <ContentPageShell
      eyebrow="Tag"
      title={`#${humanize(tag) ?? tag}`}
      lead={`Posts tagged ${humanize(tag) ?? tag}.`}
    >
      <SectionReveal>
        <section className={`${styles.section} ${content.bodySection}`}>
          {filtered.length > 0 ? (
            <PostList posts={filtered} authors={authors} />
          ) : (
            <div className={content.emptyState}>No posts with this tag yet.</div>
          )}
        </section>
      </SectionReveal>
    </ContentPageShell>
  );
}

export function generateStaticParams() {
  const tags = getTaxonomy(`content/${config.settings.blog_folder}`, "tags");
  return tags.map((tag) => ({ tag }));
}
