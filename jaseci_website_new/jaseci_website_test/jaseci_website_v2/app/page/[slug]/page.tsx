import type { Metadata } from "next";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import BlogPageBody from "@/app/components/content/BlogPageBody";
import { generateBlogStaticParams, getBlogPageData } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog · Jac",
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function LegacyBlogPaginationPage({ params }: PageProps) {
  const { slug } = await params;
  const page = parseInt(slug, 10);
  const { currentPosts, authors, currentPage, totalPages } =
    await getBlogPageData(page);

  return (
    <ContentPageShell
      eyebrow="Updates"
      title="Blog"
      lead={`Page ${currentPage} of ${totalPages}`}
    >
      <BlogPageBody
        currentPosts={currentPosts}
        authors={authors}
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </ContentPageShell>
  );
}

export { generateBlogStaticParams as generateStaticParams };
