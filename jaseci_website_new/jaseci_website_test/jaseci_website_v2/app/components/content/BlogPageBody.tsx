import SectionReveal from "@/app/components/SectionReveal";
import PostList from "@/app/components/content/PostList";
import Pagination from "@/app/components/content/Pagination";
import styles from "@/app/page.module.css";
import content from "@/app/components/content/content.module.css";
import type { ContentPage } from "@/lib/types";

type BlogPageBodyProps = {
  currentPosts: ContentPage[];
  authors: ContentPage[];
  currentPage: number;
  totalPages: number;
};

export default function BlogPageBody({
  currentPosts,
  authors,
  currentPage,
  totalPages,
}: BlogPageBodyProps) {
  return (
    <SectionReveal>
      <section className={`${styles.section} ${content.bodySection}`}>
        <PostList posts={currentPosts} authors={authors} />
        <Pagination
          basePath="/blog"
          currentPage={currentPage}
          totalPages={totalPages}
        />
      </section>
    </SectionReveal>
  );
}
