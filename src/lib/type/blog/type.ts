export const TagDataBlog = [
  "All",
  "Feature",
  "Syntax",
  "Example",
  "Tech Stack",
] as const;

export type TagSectionsBlog = (typeof TagDataBlog)[number];

export interface BlogPost {
  selected: string;
  title: string;
  excerpt: string;
  tag: Exclude<TagSectionsBlog, "All">;
  author: string;
  featured?: boolean;
}
