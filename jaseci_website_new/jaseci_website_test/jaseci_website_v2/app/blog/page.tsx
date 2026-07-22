import type { Metadata } from "next";
import ContentPageShell from "@/app/components/content/ContentPageShell";
import BlogPageBody from "@/app/components/content/BlogPageBody";
import { getBlogPageData } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog · Jac",
  description: "News, insights, and updates from the Jac and Jaseci community.",
};

export default async function BlogPage() {
  const { currentPosts, authors, currentPage, totalPages } =
    await getBlogPageData(1);

  return (
    <ContentPageShell
      eyebrow="Updates"
      title="Our Blog"
      lead="News, insights, and use cases from the Jac and Jaseci community."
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
