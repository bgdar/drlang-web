import { CombineIcon } from "@lucide/svelte";
import type { CommandDocumentasiType } from "../../../type/docs/section";

export const CommandDocsData: CommandDocumentasiType = {
  single: {
    title: "Single Command",
    icon: CombineIcon,
    desc: "Command 1 baris ",
    code: `
    // command 1 baris di tulis dengan 2 //

    //contoh ini command 1 baris 
    // int angka =20 // ini adalah angka 
     `,
  },
};
