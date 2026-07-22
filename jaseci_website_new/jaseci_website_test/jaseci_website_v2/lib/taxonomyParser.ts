import { getSinglePage } from "./contentParser";
import { slugify } from "./utils/textConverter";

export function getTaxonomy(folder: string, name: "categories" | "tags") {
  const singlePages = getSinglePage(folder);
  const taxonomies = singlePages.flatMap((page) => page.frontmatter[name] ?? []);
  return [...new Set(taxonomies.map((item) => slugify(item)))];
}
