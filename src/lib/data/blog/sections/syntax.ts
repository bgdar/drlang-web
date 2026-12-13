export const syntaxRules = [
  {
    badge: "RULE_01 // INDENTATION",
    title: "Indentasi 4 Spasi (Scope Blok)",
    summary:
      "Tidak menggunakan kurung kurawal. Setiap blok kode di dalam fungsi, perulangan, atau percabangan ditandai dengan indentasi tepat 4 spasi mirip Python.",
    code: `fn hitung_luas(panjang: int, lebar: int) -> int:
    int hasil = panjang * lebar
    if hasil > 0:
        return hasil
    return 0`,
  },
  {
    badge: "RULE_02 // BLOCK_DELIMITER",
    title: "Titik Dua (:) Pembuka Scope",
    summary:
      "Gunakan tanda titik dua (:) di akhir deklarasi fungsi atau statement kontrol untuk menandai dimulainya scope blok baru di baris berikutnya.",
    code: `fn sapa_pengguna(nama: str) -> void:
    str pesan = "Halo, " + nama
    print(pesan)`,
  },
  {
    badge: "RULE_03 // RETURN_TYPE",
    title: "Tanda Panah (->) untuk Return Type",
    summary:
      "Tipe data kembalian fungsi ditulis secara eksplisit menggunakan simbol panah (->) sebelum tanda titik dua (:).",
    code: `fn tambah(a: int, b: int) -> int:
    return a + b

fn is_valid(status: bool) -> bool:
    return status`,
  },
  {
    badge: "RULE_04 // CLEAN_EOL",
    title: "Tanpa Titik Koma (;)",
    summary:
      "Setiap baris pernyataan diakhiri langsung dengan baris baru (newline). Tidak perlu menambahkan titik koma (;) di akhir baris kode.",
    code: `int angka = 42
float pi = 3.14
str bahasa = "Dr Lang"`,
  },
  {
    badge: "RULE_05 // NAMING_CONVENTION",
    title: "Bebas snake_case atau CamelCase",
    summary:
      "Penamaan variabel maupun fungsi bersifat fleksibel. Anda bebas menggunakan gaya snake_case maupun CamelCase sesuai kebutuhan proyek.",
    code: `int total_harga = 15000
int totalDiskon = 2500

fn hitungTotalBayar(harga: int, diskon: int) -> int:
    return harga - diskon`,
  },
];
