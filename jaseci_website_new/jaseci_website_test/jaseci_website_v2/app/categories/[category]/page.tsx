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
  params: Promise<{ category: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  return {
    title: `${humanize(category)} · Categories · Jac`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const posts = getSinglePage(config.settings.blog_folder);
  const authors = getSinglePage("authors");
  const filtered = posts.filter((post) =>
    (post.frontmatter.categories ?? []).some(
      (item) => slugify(item) === category,
    ),
  );

  return (
    <ContentPageShell
      eyebrow="Category"
      title={humanize(category) ?? category}
      lead={`Posts filed under ${humanize(category) ?? category}.`}
    >
      <SectionReveal>
        <section className={`${styles.section} ${content.bodySection}`}>
          {filtered.length > 0 ? (
            <PostList posts={filtered} authors={authors} />
          ) : (
            <div className={content.emptyState}>No posts in this category yet.</div>
          )}
        </section>
      </SectionReveal>
    </ContentPageShell>
  );
}

export function generateStaticParams() {
  const categories = getTaxonomy(
    `content/${config.settings.blog_folder}`,
    "categories",
  );
  return categories.map((category) => ({ category }));
}
