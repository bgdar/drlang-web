export interface GitTreeItem {
  path: string;
  mode: string;
  type: "blob" | "tree";
  sha: string;
  url: string;
}

export interface MappedFile {
  name: string;
  path: string;
  folder: string;
  rawUrl: string;
  githubUrl: string;
}
