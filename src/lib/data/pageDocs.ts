import type { TipeBuildintSectionSelected } from "../type/buitinMethod/section";
import type { TipeDocsSectionSelected } from "../type/docs/section";
import type { pageLink } from "../type/pagesLink";
import type { TipeStdSectionSelected } from "../type/stdModule/section";

// Docs
export const pageDocsData: (pageLink & {
  tipeSection: TipeDocsSectionSelected;
})[] = [
  { name: "kolektif", tipeSection: "kolektif" },
  { name: "variabel-tipe-data", tipeSection: "variabelTipe" },
  { name: "Operator", tipeSection: "operator" },
  { name: "fungsi-dasar", tipeSection: "fungsi" },
  { name: "loop", tipeSection: "loop" },
  { name: "condition", tipeSection: "condition" },
];

// Standar method
export const pageStdMethodData: (pageLink & {
  tipeSection: TipeStdSectionSelected;
})[] = [
  { name: "drout", tipeSection: "drout" },
  { name: "drin", tipeSection: "drin" },
  { name: "mem", tipeSection: "mem" },
  { name: "conv", tipeSection: "conversi" },
];

// Builtin Method
export const pageBuiltinData: (pageLink & {
  tipeSection: TipeBuildintSectionSelected;
})[] = [
  /// untuk sementara tipeSection "" dulu , ya karena menag tidka di pakai
  { name: "concat", tipeSection: "Concat" },
  { name: "mem", tipeSection: "Malloc" },
];
