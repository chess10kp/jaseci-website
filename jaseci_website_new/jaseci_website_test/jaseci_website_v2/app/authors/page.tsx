import type { Metadata } from "next";
import config from "@/config/config.json";
import { getListPage, getSinglePage } from "@/lib/contentParser";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import AuthorGrid from "@/app/components/content/AuthorGrid";
import Pagination from "@/app/components/content/Pagination";
import SectionReveal from "@/app/components/SectionReveal";
import styles from "@/app/page.module.css";
import content from "@/app/components/content/content.module.css";

export const metadata: Metadata = {
  title: "Authors · Jac",
};

const { pagination } = config.settings;

export default function AuthorsPage() {
  const authors = getSinglePage("authors");
  const authorIndex = getListPage("content/authors/_index.md");
  const currentPage = 1;
  const totalPages = Math.max(1, Math.ceil(authors.length / pagination));
  const currentAuthors = authors.slice(0, pagination);

  return (
    <ContentPageShell
      eyebrow="People"
      title={authorIndex.frontmatter.title}
      lead="Writers and contributors behind the blog."
    >
      <SectionReveal>
        <section className={`${styles.section} ${content.bodySection}`}>
          <AuthorGrid authors={currentAuthors} />
          <Pagination
            basePath="/authors"
            currentPage={currentPage}
            totalPages={totalPages}
          />
        </section>
      </SectionReveal>
    </ContentPageShell>
  );
}
