import Link from "next/link";
import { humanize } from "@/lib/utils/textConverter";
import content from "./content.module.css";

type TaxonomyListProps = {
  items: string[];
  basePath: string;
};

export default function TaxonomyList({ items, basePath }: TaxonomyListProps) {
  return (
    <ul className={content.chipList}>
      {items.map((item) => (
        <li key={item}>
          <Link className={content.chip} href={`${basePath}/${item}`}>
            {humanize(item)}
          </Link>
        </li>
      ))}
    </ul>
  );
}
