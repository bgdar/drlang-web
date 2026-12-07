<script lang="ts">
  import DaftarPages from "../lib/components/daftarPages.svelte";
  import TerminalCode from "../lib/components/terminalCode.svelte";
  import { pageBuiltinData } from "../lib/data/pageDocs";
  import type { TipeBuildintSectionSelected } from "../lib/type/buitinMethod/section";
  // Sesuaikan path import data & type builtin Anda di bawah ini

  let searchQuery = $state("");

  // Memfilter daftar halaman berdasarkan input pencarian
  let filteredDocs = $derived(
    pageBuiltinData.filter((doc) =>
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );

  let aktiveDocs = $derived(dataCurrentSection[selectedSubSection]);

  // State langsung menggunakan TipeBuildintSectionSelected (sesuaikan default value-nya)
  let currentSection = $state<TipeBuildintSectionSelected>("Malloc");

  let dataCurrentSection = $derived.by<PartialStdSelected>(() => {
    if (currentSection === "Malloc") {
      return DroutStdData;
    } else if (currentSection == "Concat") {
      return DrinStdData;
    }
    return {};
  });

  // Langsung mengambil data aktif berdasarkan currentSection tanpa perlu sub-section
  const handleSelectedSection = (section: string) => {
    currentSection = section as TipeBuildintSectionSelected;
  };
</script>

<div
  class="theme-pixel flex flex-col md:flex-row-reverse min-h-screen bg-white-light-2 text-main"
>
  <aside
    class="w-full md:w-80 bg-white-light-3 border-b-4 md:border-b-0 md:border-l-4 border-main-3 p-6 flex flex-col md:h-[95vh] md:sticky md:top-[2.5vh] overflow-y-auto gap-6 shrink-0"
  >
    <div class="p-4 bg-white-light-2 border-4 border-main-3 pixel-box shrink-0">
      <DaftarPages
        bind:searchQuery
        {handleSelectedSection}
        {filteredDocs}
        activePage={currentSection}
      />
    </div>
  </aside>

  <main class="flex-1 p-6 md:p-12 md:pr-16 overflow-y-auto">
    <header class="mb-12 pb-6 border-b-4 border-main-3">
      <div
        class="inline-block px-3 py-1 mb-4 bg-main text-white-light-2 border-2 border-main-3"
      >
        <span class="font-pixel-title text-[10px] tracking-wider uppercase">
          &gt; Docs_v1.0
        </span>
      </div>

      <h1
        class="font-pixel-title text-2xl sm:text-3xl md:text-4xl text-main mb-4 leading-snug drop-shadow-[3px_3px_0_var(--color-gray-4)]"
      >
        Dokumentasi Built-in
      </h1>
      <p
        class="font-pixel-body text-gray-1 text-sm sm:text-base leading-relaxed"
      >
        Pelajari sintaks dasar dan fitur bawaan bahasa pemrograman ini.
      </p>
    </header>

    <section
      class="mb-10 p-6 bg-white-light-3 border-4 border-main-3 pixel-box"
    >
      <h2
        class="font-pixel-title text-base sm:text-lg text-main-1 mb-4 flex items-center gap-2"
      >
        <span class="text-gray-1">#</span> Pendahuluan
      </h2>
      <p class="font-pixel-body text-main-3 text-xs sm:text-sm leading-relaxed">
        Fitur built-in tersedia secara global tanpa perlu mengimpor modul
        tambahan. Pilih topik di sebelah kanan untuk melihat contoh penggunaan.
      </p>
    </section>

    <section class="mb-10">
      <TerminalCode
        currentSection={String(currentSection)}
        tipeSelected={currentSection}
        aktiveDocs={undefined}
      />
    </section>
  </main>
</div>
