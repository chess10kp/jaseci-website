import Link from "next/link";
import config from "@/config/config.json";
import dateFormat from "@/lib/utils/dateFormat";
import { humanize, slugify } from "@/lib/utils/textConverter";
import type { ContentPage } from "@/lib/types";
import content from "./content.module.css";

type PostListProps = {
  posts: ContentPage[];
  authors: ContentPage[];
};

// Mirrors the layout/structure of the current jaseci.org blog list:
//  - the first post is a full-width "featured" card with a large hero image
//  - every other post flows into a responsive 2-column grid (smaller images)
//  - each card shows the author avatar + name, date, and ▣-marked categories,
//    then the title and an excerpt.
// Styled with v2's design tokens so it sits inside the rest of the redesign.
export default function PostList({ posts, authors }: PostListProps) {
  const { summary_length } = config.settings;

  return (
    <div className={content.postList}>
      {posts.map((post, index) => {
        const isFeatured = index === 0;
        const authorLinks = authors.filter((author) =>
          (post.frontmatter.authors ?? [])
            .map((name) => slugify(name))
            .includes(slugify(author.frontmatter.title)),
        );

        return (
          <article
            key={post.slug}
            className={`${content.postCard} ${
              isFeatured ? content.postCardFeatured : ""
            }`}
          >
            {post.frontmatter.image ? (
              <Link
                href={`/${post.slug}`}
                className={`${content.postImageWrap} ${
                  isFeatured
                    ? content.postImageWrapFeatured
                    : content.postImageWrapCompact
                }`}
                aria-label={post.frontmatter.title}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={content.postImage}
                  src={post.frontmatter.image}
                  alt={post.frontmatter.title}
                  loading={isFeatured ? "eager" : "lazy"}
                />
              </Link>
            ) : null}

            <div className={content.postBody}>
              <ul className={content.postMeta}>
                <li className={content.postMetaAuthors}>
                  {authorLinks.map((author) => (
                    <Link
                      key={author.slug}
                      href={`/authors/${author.slug}`}
                      className={content.postAuthor}
                    >
                      {author.frontmatter.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className={content.postAuthorAvatar}
                          src={author.frontmatter.image}
                          alt={author.frontmatter.title}
                        />
                      ) : null}
                      <span>{author.frontmatter.title}</span>
                    </Link>
                  ))}
                </li>
                {post.frontmatter.date ? (
                  <li className={content.postMetaDate}>
                    {dateFormat(post.frontmatter.date)}
                  </li>
                ) : null}
                {(post.frontmatter.categories ?? []).length > 0 ? (
                  <li className={content.postMetaCats}>
                    {(post.frontmatter.categories ?? []).map((category) => (
                      <Link
                        key={category}
                        href={`/categories/${slugify(category)}`}
                      >
                        <span className={content.postCategoryMark} aria-hidden>
                          ▣
                        </span>
                        {humanize(category)}
                      </Link>
                    ))}
                  </li>
                ) : null}
              </ul>

              <h2
                className={`${content.postTitle} ${
                  isFeatured ? content.postTitleFeatured : ""
                }`}
              >
                <Link href={`/${post.slug}`}>{post.frontmatter.title}</Link>
              </h2>

              <p className={content.postExcerpt}>
                {post.content.slice(0, Number(summary_length))}…
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
