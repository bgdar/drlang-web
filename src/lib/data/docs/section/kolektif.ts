import type { KolektifDokumentasiType } from "../../../type/docs/section";
import { Braces, Brackets, Layers, ListTree } from "@lucide/svelte";

export const KolektifDocsData: KolektifDokumentasiType = {
  array: {
    title: "Array",
    icon: Brackets,
    desc: "Array adalah koleksi elemen dengan tipe data sejenis yang memiliki ukuran tetap (fixed-size). Dialokasikan langsung di dalam Stack untuk performa pencarian indeks yang instan dan penggunaan memori yang sangat efisien.",
    code: `// Inisialisasi array dengan ukuran tetap (5 elemen)
arr data = [Int, 5][1,2,3,4,5];

// Akses elemen berbasis indeks (O(1))
int nilai = data[0]; // type nya harus sama

// Array Mutable , atau hanya bisa Read 
// data[2] = some_nilai 

`,
  },
  vector: {
    title: "Vector",
    icon: Layers,
    desc: "Vector adalah array dinamis yang ukurannya dapat bertambah atau berkurang secara fleksibel saat runtime. Dialokasikan di dalam Heap dan secara otomatis melakukan realokasi kapasitas ketika ruang penyimpanan penuh.",
    code: `// Membuat vector dinamis baru
vec vector = [int][1,2];

// mengakses 
int sample1 = vector[0]

// Menambahkan data secara dinamis
vector.push(100);
vector.push(200);`,
  },
  list: {
    title: "List",
    icon: ListTree,
    desc: "List adalah structure data yang memiliki expresi , dan bisa menyimpan banyak jenis type , bahkan operasi di dalam nya",
    code: `// Inisialisasi linked list baru
list listData = [];

// Menambah elemen di depan dan belakang
listData.push_front(5);
angka.push_back(40);`,
  },

  obj: {
    title: "List",
    icon: Braces,
    desc: "Objek Adalah Type data Key value sama halnya seperti Dictionary ( Python ) / Objek ( javascript )",
    code: `// Inisialisasi Objek baru
obj objDataInt = int:
  1 : "nillai 1",
  2 : "nilai 2",

obj objDataStr = str :
      "key1" : "value1",
      "key2" : "value2", 

// Mengakses by Key
str value_1 = objData[1] 

// Mengubah Value 
objDataStr["key1"] = "value change"
`,

  },
};
