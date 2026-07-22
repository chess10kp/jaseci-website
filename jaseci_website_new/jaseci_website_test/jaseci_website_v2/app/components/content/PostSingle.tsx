import Link from "next/link";
import dateFormat from "@/lib/utils/dateFormat";
import { humanize, slugify } from "@/lib/utils/textConverter";
import type { ContentPage } from "@/lib/types";
import MarkdownContent from "./MarkdownContent";
import content from "./content.module.css";

type PostSingleProps = {
  post: ContentPage;
  authors: ContentPage[];
};

export default function PostSingle({ post, authors }: PostSingleProps) {
  const { frontmatter } = post;
  const authorLinks = authors.filter((author) =>
    (frontmatter.authors ?? [])
      .map((name) => slugify(name))
      .includes(slugify(author.frontmatter.title)),
  );

  return (
    <article>
      <div className={content.postMeta}>
        {authorLinks.map((author) => (
          <Link key={author.slug} href={`/authors/${author.slug}`}>
            {author.frontmatter.title}
          </Link>
        ))}
        {frontmatter.date ? <span>{dateFormat(frontmatter.date)}</span> : null}
        {(frontmatter.categories ?? []).map((category) => (
          <Link key={category} href={`/categories/${slugify(category)}`}>
            {humanize(category)}
          </Link>
        ))}
      </div>

      {frontmatter.image ? (
        <div className={`${content.postImageWrap} ${content.postImageWrapFeatured}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={content.postImage}
            src={frontmatter.image}
            alt={frontmatter.title}
          />
        </div>
      ) : null}

      <MarkdownContent source={post.content} />

      {(frontmatter.tags ?? []).length > 0 ? (
        <ul className={content.chipList} style={{ marginTop: "32px" }}>
          {frontmatter.tags!.map((tag) => (
            <li key={tag}>
              <Link className={content.chip} href={`/tags/${slugify(tag)}`}>
                #{humanize(tag)}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
