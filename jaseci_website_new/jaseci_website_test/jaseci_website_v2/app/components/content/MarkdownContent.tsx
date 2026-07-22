import { markdownToHtml } from "@/lib/utils/textConverter";
import content from "./content.module.css";

export default function MarkdownContent({ source }: { source: string }) {
  return (
    <div
      className={content.prose}
      dangerouslySetInnerHTML={{ __html: markdownToHtml(source) }}
    />
  );
}
