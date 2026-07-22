export type Frontmatter = {
  title: string;
  description?: string;
  date?: string;
  image?: string;
  url?: string;
  categories?: string[];
  authors?: string[];
  tags?: string[];
  draft?: boolean;
  layout?: string;
  meta_title?: string;
  social?: Record<string, string>;
  noindex?: boolean;
  canonical?: string;
};

export type ContentPage = {
  frontmatter: Frontmatter;
  slug: string;
  content: string;
};
