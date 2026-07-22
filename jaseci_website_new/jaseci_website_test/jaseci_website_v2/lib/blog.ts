import config from "@/config/config.json";
import { getSinglePage } from "@/lib/contentParser";

const { blog_folder, pagination } = config.settings;

export async function getBlogPageData(page: number) {
  const posts = getSinglePage(blog_folder);
  const authors = getSinglePage("authors");
  const currentPage = Number.isFinite(page) && page > 0 ? page : 1;
  const totalPages = Math.max(1, Math.ceil(posts.length / pagination));
  const indexOfLastPost = currentPage * pagination;
  const indexOfFirstPost = indexOfLastPost - pagination;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  return { posts, authors, currentPage, totalPages, currentPosts };
}

export function generateBlogStaticParams() {
  const posts = getSinglePage(blog_folder);
  const totalPages = Math.ceil(posts.length / pagination);
  const paths: { slug: string }[] = [];

  for (let i = 2; i <= totalPages; i++) {
    paths.push({ slug: String(i) });
  }

  return paths;
}
