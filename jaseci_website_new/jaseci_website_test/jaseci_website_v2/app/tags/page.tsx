import type { Metadata } from "next";
import config from "@/config/config.json";
import { getTaxonomy } from "@/lib/taxonomyParser";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import TaxonomyList from "@/app/components/content/TaxonomyList";
import SectionReveal from "@/app/components/SectionReveal";
import styles from "@/app/page.module.css";
import content from "@/app/components/content/content.module.css";

export const metadata: Metadata = {
  title: "Tags · Jac",
};

export default function TagsPage() {
  const tags = getTaxonomy(`content/${config.settings.blog_folder}`, "tags");

  return (
    <ContentPageShell
      eyebrow="Topics"
      title="Tags"
      lead="Browse posts by tag."
    >
      <SectionReveal>
        <section className={`${styles.section} ${content.bodySection}`}>
          <TaxonomyList items={tags} basePath="/tags" />
        </section>
      </SectionReveal>
    </ContentPageShell>
  );
}
