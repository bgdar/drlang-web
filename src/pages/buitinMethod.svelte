<script lang="ts">
  import DaftarPages from "../lib/components/daftarPages.svelte";
  import TerminalCode from "../lib/components/terminalCode.svelte";
  import { BuiltinDocsData } from "../lib/data/buildint/section";
  import { pageBuiltinData } from "../lib/data/pageDocs";
  import type { TipeBuildintSectionSelected } from "../lib/type/buitinMethod/section";
  import type { DokumentasiCodeItem } from "../lib/type/codeItem";

  // Import data dokumentasi built-in Anda (sesuaikan nama export & path-nya)

  let searchQuery = $state("");
  let currentSection = $state<TipeBuildintSectionSelected>("Malloc");

  // Memfilter daftar halaman di sidebar berdasarkan pencarian
  let filteredDocs = $derived(
    pageBuiltinData.filter((doc) =>
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );

  // Langsung mengambil objek DokumentasiCodeItem aktif (1 level tanpa sub-section)
  let aktiveDocs = $derived<DokumentasiCodeItem | undefined>(
    BuiltinDocsData[currentSection],
  );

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

    <div
      class="p-4 bg-main text-white-light-1 border-4 border-main-3 space-y-2"
    >
      <span
        class="inline-block px-2 py-0.5 bg-white-light-2 text-main font-pixel-title text-[8px] uppercase"
      >
        GLOBAL_SCOPE
      </span>
      <p class="font-pixel-body text-[11px] text-gray-3 leading-relaxed">
        Metode <strong class="text-white-light-2">{currentSection}</strong>
        aktif secara otomatis tanpa deklarasi
        <code class="text-white-light-2">call std.*</code>.
      </p>
    </div>
  </aside>

  <!-- KONTEN UTAMA -->
  <main class="flex-1 p-6 md:p-12 md:pr-16 overflow-y-auto">
    <header class="mb-10 pb-6 border-b-4 border-main-3">
      <div
        class="inline-block px-3 py-1 mb-4 bg-main text-white-light-2 border-2 border-main-3"
      >
        <span class="font-pixel-title text-[10px] tracking-wider uppercase">
          &gt; Builtin_Docs_v1.0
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
        Pelajari fungsi dan metode bawaan Dr Lang yang tersedia secara global.
      </p>
    </header>

    <section
      class="mb-10 p-6 bg-white-light-3 border-4 border-main-3 pixel-box space-y-4"
    >
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2
          class="font-pixel-title text-base sm:text-lg text-main-1 flex items-center gap-2"
        >
          <span class="text-gray-1">#</span> Pendahuluan
        </h2>

        <span
          class="px-2.5 py-1 bg-main text-white-light-2 font-pixel-title text-[9px] uppercase"
        >
          ACTIVE: {currentSection}
        </span>
      </div>

      <p class="font-pixel-body text-main-3 text-xs sm:text-sm leading-relaxed">
        Fitur built-in tersedia secara global di seluruh scope program tanpa
        perlu mengimpor modul eksternal. Pilih metode di panel sebelah kanan
        untuk melihat spesifikasi dan contoh kodenya.
      </p>

      <div
        class="pt-3 border-t-2 border-gray-4 flex flex-wrap items-center gap-2"
      >
        <span class="font-pixel-title text-[9px] text-gray-1 uppercase mr-1">
          Pilih Cepat:
        </span>
        {#each pageBuiltinData as item (item.name)}
          <button
            type="button"
            onclick={() => handleSelectedSection(item.name)}
            class="font-pixel-title px-3 py-1.5 text-[9px] uppercase border-2 cursor-pointer transition-none
              {currentSection === item.name
              ? 'bg-main text-white-light-2 border-main'
              : 'bg-white-light-2 text-main-2 border-main-3 hover:bg-white-light-1'}"
          >
            {item.name}
          </button>
        {/each}
      </div>
    </section>

    <section class="mb-10">
      {#if aktiveDocs}
        <TerminalCode
          currentSection={String(currentSection)}
          tipeSelected={currentSection}
          {aktiveDocs}
        />
      {:else}
        <div
          class="p-6 bg-white-light-3 border-4 border-main-3 pixel-box text-center space-y-2"
        >
          <p class="font-pixel-title text-xs text-main-1">
            Dokumentasi Tidak Ditemukan
          </p>
          <p class="font-pixel-body text-xs text-gray-1">
            Data untuk metode <strong>{currentSection}</strong> belum tersedia
            di
            <code>BuiltinDocsData</code>.
          </p>
        </div>
      {/if}
    </section>
  </main>
</div>
