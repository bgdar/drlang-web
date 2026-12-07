import type { VariableTipeDokumentasiType } from "../../../type/docs/section";
import { DecimalsArrowRight, Hash, Type } from "@lucide/svelte";

export const VariableTipeDocsData: VariableTipeDokumentasiType = {
  int: {
    title: "Integer (int)",
    icon: Hash,
    desc: "Tipe data untuk bilangan bulat (tanpa pecahan). Di Dr Lang, int direpresentasikan sebagai i32 secara default untuk efisiensi pemrosesan CPU optimal.",
    code: `
call std.drout
int umur = 25;
int tahun = 2026;

drout.log(umur)
drout.log(tahun)
`,
  },

  str: {
    title: "String (str)",
    icon: Type,
    desc: "Tipe data untuk deretan karakter teks UTF-8. Bersifat immutable secara default dan efisien dalam pengelolaan alokasi memori string literal.",
    code: `
call std.drout

str nama = "Dr Lang"
str salam = "Halo Dunia!"

drout.log(salam + " Selamat datang di " + nama)`,
  },
  float: {
    title: "Floating-Point (float)",
    icon: DecimalsArrowRight,
    desc: "Tipe data untuk bilangan desimal atau pecahan. Menggunakan presisi standar f64 untuk perhitungan matematis dengan tingkat akurasi tinggi.",
    code: `
float ipk = 3.92
float versi = 1.0

let hasil: float = ipk * versi;
drout.log( hasil)`,
  },
};
