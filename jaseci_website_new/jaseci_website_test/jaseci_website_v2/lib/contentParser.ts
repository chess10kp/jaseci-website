import fs from "fs";
import matter from "gray-matter";
import path from "path";
import type { ContentPage, Frontmatter } from "./types";
import { sortByDate } from "./utils/sortFunctions";

const contentRoot = path.join(process.cwd(), "content");

function readMarkdownFile(filePath: string): ContentPage {
  const pageData = fs.readFileSync(filePath, "utf-8");
  const pageDataParsed = matter(pageData);
  const filename = path.basename(filePath, ".md");
  const frontmatter = pageDataParsed.data as Frontmatter;
  const url = frontmatter.url
    ? String(frontmatter.url).replace(/^\//, "")
    : filename;

  return {
    frontmatter,
    slug: url,
    content: pageDataParsed.content,
  };
}

export function getListPage(filePath: string) {
  const absolute = path.isAbsolute(filePath)
    ? filePath
    : path.join(process.cwd(), filePath);
  const pageData = fs.readFileSync(absolute, "utf-8");
  const pageDataParsed = matter(pageData);
  return {
    frontmatter: pageDataParsed.data as Frontmatter,
    content: pageDataParsed.content,
  };
}

export function getSinglePage(folder: string): ContentPage[] {
  const folderPath = folder.startsWith("content/")
    ? path.join(process.cwd(), folder)
    : path.join(contentRoot, folder.replace(/^content\//, ""));

  const files = fs.readdirSync(folderPath);
  const markdownFiles = files.filter(
    (file) => file.endsWith(".md") && !file.startsWith("_"),
  );

  const singlePages = markdownFiles.map((filename) =>
    readMarkdownFile(path.join(folderPath, filename)),
  );

  return sortByDate(
    singlePages.filter(
      (page) =>
        !page.frontmatter.draft && page.frontmatter.layout !== "404",
    ),
  );
}

export function getRegularPage(slug: string): ContentPage {
  const posts = getSinglePage("posts");
  const regularPages = getSinglePage(".");

  const post = posts.find((page) => page.slug === slug);
  if (post) return post;

  const regular = regularPages.find((page) => page.slug === slug);
  if (regular) return regular;

  const notFound = getListPage(path.join(contentRoot, "404.md"));
  return {
    frontmatter: notFound.frontmatter,
    slug,
    content: notFound.content,
  };
}
