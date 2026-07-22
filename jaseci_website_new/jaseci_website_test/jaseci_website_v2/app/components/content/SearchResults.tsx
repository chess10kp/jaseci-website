"use client";

import { useSearchParams } from "next/navigation";
import type { ContentPage } from "@/lib/types";
import { slugify } from "@/lib/utils/textConverter";
import PostList from "./PostList";
import content from "./content.module.css";

type SearchResultsProps = {
  posts: ContentPage[];
  authors: ContentPage[];
};

export default function SearchResults({ posts, authors }: SearchResultsProps) {
  const searchParams = useSearchParams();
  const key = searchParams.get("key") ?? "";
  const keyword = slugify(key);

  const results = posts.filter((post) => {
    if (slugify(post.frontmatter.title).includes(keyword)) return true;
    if (
      (post.frontmatter.categories ?? []).some((category) =>
        slugify(category).includes(keyword),
      )
    ) {
      return true;
    }
    if (
      (post.frontmatter.tags ?? []).some((tag) => slugify(tag).includes(keyword))
    ) {
      return true;
    }
    return slugify(post.content).includes(keyword);
  });

  return (
    <div>
      <p className={content.lead}>
        {key
          ? `Results for “${key}”`
          : "Enter a search term in the URL, e.g. /search?key=ai"}
      </p>

      {key && results.length > 0 ? (
        <PostList posts={results} authors={authors} />
      ) : key ? (
        <div className={content.emptyState}>No posts matched your search.</div>
      ) : null}
    </div>
  );
}
