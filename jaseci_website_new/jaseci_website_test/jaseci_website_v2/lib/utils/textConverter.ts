import { slug } from "github-slugger";
import { marked } from "marked";

export function slugify(content: string | null | undefined) {
  if (!content) return "";
  return slug(content);
}

export function humanize(content: string | null | undefined) {
  if (!content) return "";
  return content
    .replace(/^[\s_]+|[\s_]+$/g, "")
    .replace(/[_\s]+/g, " ")
    .replace(/^[a-z]/, (m) => m.toUpperCase());
}

export function markdownToHtml(content: string) {
  return marked.parse(content) as string;
}
