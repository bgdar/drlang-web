// di builtint , section cuman 1 bagian  bedan dengan docs dan standar method

import { CombineIcon, CpuIcon } from "@lucide/svelte";
import type { TipeBuildintSectionSelected } from "../../type/buitinMethod/section";
import type { DokumentasiCodeItem } from "../../type/codeItem";

export const BuiltinDocsData: Record<
  TipeBuildintSectionSelected,
  DokumentasiCodeItem
> = {
  Malloc: {
    title: "Alokasi Memori (malloc)",
    icon: CpuIcon,
    desc: "Mengalokasikan blok memori dinamis dengan ukuran tertentu secara langsung tanpa perlu mengimpor modul tambahan.",
    code: `// Alokasi memori dinamis menggunakan built-in malloc
fn main() -> int :
    var ptr = malloc(64)
    return 0`,
  },
  Concat: {
    title: "Penggabungan Data (concat)",
    icon: CombineIcon,
    desc: "Menggabungkan dua string atau koleksi secara langsung menjadi satu nilai baru.",
    code: `// Menggabungkan dua teks dengan built-in concat
fn main() :
    str hasil = concat("Dr ", "Lang")
    print(hasil)`,
  },
};
