import type { Metadata } from "next";
import config from "@/config/config.json";
import { getTaxonomy } from "@/lib/taxonomyParser";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import TaxonomyList from "@/app/components/content/TaxonomyList";
import SectionReveal from "@/app/components/SectionReveal";
import styles from "@/app/page.module.css";
import content from "@/app/components/content/content.module.css";

export const metadata: Metadata = {
  title: "Categories · Jac",
};

export default function CategoriesPage() {
  const categories = getTaxonomy(`content/${config.settings.blog_folder}`, "categories");

  return (
    <ContentPageShell
      eyebrow="Topics"
      title="Categories"
      lead="Browse posts by topic."
    >
      <SectionReveal>
        <section className={`${styles.section} ${content.bodySection}`}>
          <TaxonomyList items={categories} basePath="/categories" />
        </section>
      </SectionReveal>
    </ContentPageShell>
  );
}
