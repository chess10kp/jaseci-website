import Link from "next/link";
import type { ContentPage } from "@/lib/types";
import content from "./content.module.css";

export default function AuthorGrid({ authors }: { authors: ContentPage[] }) {
  return (
    <div className={content.authorGrid}>
      {authors.map((author) => (
        <article key={author.slug} className={content.authorCard}>
          {author.frontmatter.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              className={content.authorImage}
              src={author.frontmatter.image}
              alt={author.frontmatter.title}
              loading="lazy"
            />
          ) : null}
          <h3 className={content.authorName}>
            <Link href={`/authors/${author.slug}`}>
              {author.frontmatter.title}
            </Link>
          </h3>
          <p className={content.authorBio}>
            {author.content.slice(0, 140)}
            {author.content.length > 140 ? "…" : ""}
          </p>
        </article>
      ))}
    </div>
  );
}
