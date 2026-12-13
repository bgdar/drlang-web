import type { BlogPost } from "../../type/blog/type";

export const mainPostsBlog: BlogPost[] = [
  {
    selected: "Feature Dr Lang",
    title: "Dr Lang v1.0 Resmi Dirilis: Sintaks Ringkas & Eksekusi Cepat",
    excerpt:
      "Pelajari fitur utama di versi stabil pertama Dr Lang, mulai dari modul standar std.drout hingga peningkatan kecepatan compiler.",
    tag: "Feature",
    author: "Tim Core Dr Lang",
    featured: true,
  },
  {
    selected: "Syntax Dr Lang",
    title: "Aturan Penulisan & Gaya Sintaks Dr Lang",
    excerpt:
      "Panduan lengkap struktur indentasi 4 spasi, deklarasi fungsi dengan titik dua (:), return type (->), serta aturan penulisan bebas titik koma.",
    tag: "Syntax",
    author: "Tim Core Dr Lang",
    featured: false,
  },
  {
    selected: "Contoh Penggunaan",
    title: "Dr Lang Example & Studi Kasus Kode",
    excerpt:
      "Kumpulan contoh kode praktis mulai dari variabel, perulangan, kondisi, koleksi data, hingga pemanggilan modul dari repositori resmi.",
    tag: "Example",
    author: "Tim Core Dr Lang",
    featured: false,
  },
  {
    selected: "Tech Stack Dr Lang",
    title: "Arsitektur Kompilator: Dibangun dengan Rust & LLVM IR",
    excerpt:
      "Mengenal teknologi inti di balik layar Dr Lang, mulai dari proses Lexer, Parser, Semantic Analyzer di Rust hingga kompilasi native melalui LLVM.",
    tag: "Tech Stack",
    author: "Tim Core Dr Lang",
    featured: false,
  },
];
