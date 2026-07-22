import Link from "next/link";
import content from "./content.module.css";

type PaginationProps = {
  basePath: string;
  currentPage: number;
  totalPages: number;
};

export default function Pagination({
  basePath,
  currentPage,
  totalPages,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const hrefForPage = (page: number) => {
    if (page === 1) return basePath;
    return `${basePath}/page/${page}`;
  };

  return (
    <nav className={content.pagination} aria-label="Pagination">
      {currentPage > 1 ? (
        <Link
          className={content.pageLink}
          href={hrefForPage(currentPage - 1)}
          aria-label="Previous page"
        >
          ←
        </Link>
      ) : (
        <span className={content.pageDisabled} aria-hidden>
          ←
        </span>
      )}

      {pages.map((page) =>
        page === currentPage ? (
          <span key={page} className={content.pageCurrent} aria-current="page">
            {page}
          </span>
        ) : (
          <Link key={page} className={content.pageLink} href={hrefForPage(page)}>
            {page}
          </Link>
        ),
      )}

      {currentPage < totalPages ? (
        <Link
          className={content.pageLink}
          href={hrefForPage(currentPage + 1)}
          aria-label="Next page"
        >
          →
        </Link>
      ) : (
        <span className={content.pageDisabled} aria-hidden>
          →
        </span>
      )}
    </nav>
  );
}
