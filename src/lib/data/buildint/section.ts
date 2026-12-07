// di builtint , section cuman 1 bagian  bedan dengan docs dan standar method

export const FunctionDocsData: FunctionDokumentasiType = {
  basic: {
    title: "Deklarasi Function (fn)",
    icon: BracesIcon,
    desc: "Function di Dr Lang diawali dengan kata kunci fn, diikuti tanda titik dua (:) dan indentasi spasi sebagai penanda blok kode. Secara default, parameter dan nilai kembalian bernilai void/Null jika tidak didefinisikan.",
    code: `call std.drout

// Deklarasi dasar tanpa parameter
fn sapa() :
    drout.log("Halo dari Dr Lang!")

sapa()`,
  },
};
