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

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function AuthorsPaginationPage({ params }: PageProps) {
  const { slug } = await params;
  const page = parseInt(slug, 10);
  const authors = getSinglePage("authors");
  const authorIndex = getListPage("content/authors/_index.md");
  const currentPage = Number.isFinite(page) && page > 0 ? page : 1;
  const totalPages = Math.max(1, Math.ceil(authors.length / pagination));
  const indexOfLast = currentPage * pagination;
  const indexOfFirst = indexOfLast - pagination;
  const currentAuthors = authors.slice(indexOfFirst, indexOfLast);

  return (
    <ContentPageShell
      eyebrow="People"
      title={authorIndex.frontmatter.title}
      lead={`Page ${currentPage} of ${totalPages}`}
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

export function generateStaticParams() {
  const authors = getSinglePage("authors");
  const totalPages = Math.ceil(authors.length / pagination);
  const paths: { slug: string }[] = [];

  for (let i = 2; i <= totalPages; i++) {
    paths.push({ slug: String(i) });
  }

  return paths;
}
