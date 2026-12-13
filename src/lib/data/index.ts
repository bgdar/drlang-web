import { Zap, ShieldCheck, Layers  , Indent, AlignLeft, Sparkles} from "@lucide/svelte";

export const features = [
  {
    title: "Kinerja Tinggi",
    desc: "Sangat cepat dan hemat memori ",
    icon: Zap,
  },
  {
    title: "Keamanan Memori",
    desc: "Menjamin keamanan memori dan thread-safety lewat compiler yang ketat.",
    icon: ShieldCheck,
  },
  {
    title: "Produktivitas",
    desc: "Dokumentasi lengkap, compiler ramah, dan perkakas manajemen paket terbaik.",
    icon: Layers,
  },
];



export const languageStyle = [
  {
    title: "Off-side Rule (4 Spaces)",
    desc: "Code block scopes are strictly defined by 4-space indentation without curly braces.",
    icon: Indent,
    indentClass: "md:ml-0",
  },
  {
    title: "Semicolon-less",
    desc: "Uses line breaks as statement terminators for cleaner and less cluttered code.",
    icon: AlignLeft,
    indentClass: "md:ml-14",
  },
  {
    title: "Clean & Readable",
    desc: "Eliminates redundant symbols so you can stay focused on program logic.",
    icon: Sparkles,
    indentClass: "md:ml-28",
  },
];

