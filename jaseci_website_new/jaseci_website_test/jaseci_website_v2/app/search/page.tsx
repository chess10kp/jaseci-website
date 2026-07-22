import type { Metadata } from "next";
import { Suspense } from "react";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import SearchResults from "@/app/components/content/SearchResults";
import SectionReveal from "@/app/components/SectionReveal";
import config from "@/config/config.json";
import { getSinglePage } from "@/lib/contentParser";
import styles from "@/app/page.module.css";
import content from "@/app/components/content/content.module.css";

export const metadata: Metadata = {
  title: "Search · Jac",
  description: "Search blog posts on the Jac website.",
};

export default function SearchPage() {
  const authors = getSinglePage("authors");
  const posts = getSinglePage(config.settings.blog_folder);

  return (
    <ContentPageShell
      eyebrow="Discover"
      title="Search"
      lead="Find posts by title, category, tag, or content."
    >
      <SectionReveal>
        <section className={`${styles.section} ${content.bodySection}`}>
          <Suspense fallback={<p className={content.lead}>Searching…</p>}>
            <SearchResults posts={posts} authors={authors} />
          </Suspense>
        </section>
      </SectionReveal>
    </ContentPageShell>
  );
}
