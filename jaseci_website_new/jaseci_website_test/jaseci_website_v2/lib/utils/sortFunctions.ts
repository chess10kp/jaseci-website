import type { ContentPage } from "../types";

export function sortByDate(array: ContentPage[]) {
  return [...array].sort(
    (a, b) =>
      new Date(b.frontmatter.date ?? 0).getTime() -
      new Date(a.frontmatter.date ?? 0).getTime(),
  );
}
