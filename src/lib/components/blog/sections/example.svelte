<script lang="ts">
  import { onMount } from "svelte";
  import type {
    GitTreeItem,
    MappedFile,
  } from "../../../type/blog/sections/example";

  let {
    searchQuery = "",
  }: {
    searchQuery?: string;
  } = $props();

  const OWNER = "bgdar";
  const REPO = "drlang-example";
  const BRANCH = "main";

  let allFiles = $state<MappedFile[]>([]);
  let folders = $state<string[]>([]);
  let activeFolder = $state<string>("ALL");
  let selectedFile = $state<MappedFile | null>(null);
  let fileContent = $state<string>("");

  let isLoading = $state<boolean>(true);
  let isLoadingCode = $state<boolean>(false);
  let errorMessage = $state<string | null>(null);
  let copied = $state<boolean>(false);

  // Filter file berdasarkan folder aktif dan pencarian dari parent
  let visibleFiles = $derived(
    allFiles.filter((file) => {
      const matchFolder =
        activeFolder === "ALL" || file.folder === activeFolder;
      const matchSearch =
        file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        file.path.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFolder && matchSearch;
    }),
  );

  //Ambil & petakan seluruh folder + file .dr dari GitHub
  async function loadRepositoryMap() {
    isLoading = true;
    errorMessage = null;

    try {
      // *Bgdar : oh dia mengambil api <https://docs.github.com/en/rest/repos/repos?apiVersion=2026-03-10#get-a-repository>
      const treeUrl = `https://api.github.com/repos/${OWNER}/${REPO}/git/trees/${BRANCH}?recursive=1`;

      const res = await fetch(treeUrl, {
        headers: {
          Accept: "application/vnd.github+json",
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data: { tree: GitTreeItem[] } = await res.json();
      //  console.info("GitHub Tree Data:", data);

      // Petakan hanya file .dr dan abaikan folder build _dr_output
      const mapped: MappedFile[] = data.tree
        .filter(
          (item) =>
            item.type === "blob" &&
            item.path.endsWith(".dr") &&
            !item.path.startsWith("_dr_output"),
        )
        .map((item) => {
          const parts = item.path.split("/");
          const fileName = parts[parts.length - 1];
          const folderName =
            parts.length > 1 ? parts.slice(0, -1).join("/") : "root";

          return {
            name: fileName,
            path: item.path,
            folder: folderName,
            rawUrl: `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/${item.path}`,
            githubUrl: `https://github.com/${OWNER}/${REPO}/blob/${BRANCH}/${item.path}`,
          };
        });

      allFiles = mapped;

      // Ekstrak daftar nama folder unik (misal: root, operator, sub)
      folders = Array.from(new Set(mapped.map((f) => f.folder)));

      // Otomatis buka file main.dr atau file pertama
      const defaultFile =
        mapped.find((f) => f.name === "main.dr") ?? mapped[0] ?? null;
      if (defaultFile) {
        await openFile(defaultFile);
      }
    } catch (err) {
      errorMessage =
        err instanceof Error ? err.message : "Gagal memetakan repositori.";
    } finally {
      isLoading = false;
    }
  }

  // 2. Ambil isi kode file .dr yang dipilih
  async function openFile(file: MappedFile) {
    selectedFile = file;
    isLoadingCode = true;

    try {
      const res = await fetch(file.rawUrl);
      if (!res.ok) throw new Error("Gagal membaca file.");
      fileContent = await res.text();
    } catch {
      fileContent = "// Tidak dapat memuat isi kode dari GitHub.";
    } finally {
      isLoadingCode = false;
    }
  }

  function copyCode() {
    if (!fileContent) return;
    navigator.clipboard.writeText(fileContent);
    copied = true;
    setTimeout(() => (copied = false), 1500);
  }

  onMount(() => {
    loadRepositoryMap();
  });
</script>

<div class="space-y-8">
  <!-- HEADER & PETA FOLDER -->
  <section
    class="p-6 sm:p-8 bg-white-light-3 border-4 border-main-3 pixel-box space-y-5"
  >
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="space-y-2">
        <span
          class="inline-block px-2.5 py-1 bg-main text-white-light-2 font-pixel-title text-[9px] uppercase"
        >
          &gt; GITHUB_TREE_MAP // REPOSITORY
        </span>
        <h3 class="font-pixel-title text-lg sm:text-xl text-main">
          Peta Folder &amp; Contoh Kode
        </h3>
        <p class="font-pixel-body text-xs text-main-3 leading-relaxed">
          Dipetakan langsung dari repositori
          <code class="px-1.5 py-0.5 bg-white-light-1 text-main font-mono">
            {OWNER}/{REPO}
          </code>. Pilih folder untuk memfilter contoh kode.
        </p>
      </div>

      <a
        href="https://github.com/{OWNER}/{REPO}"
        target="_blank"
        rel="noopener noreferrer"
        class="font-pixel-title px-4 py-3 text-[9px] uppercase bg-main text-white-light-2 border-2 border-main hover:bg-main-2 shrink-0"
      >
        Buka Repo &gt;
      </a>
    </div>

    <!-- KARTU PEMETAAN FOLDER (ALL, root, operator, sub) -->
    {#if !isLoading && !errorMessage}
      <div class="pt-3 border-t-2 border-gray-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onclick={() => (activeFolder = "ALL")}
          class="font-pixel-title px-3 py-2 text-[9px] uppercase border-2 cursor-pointer transition-none
            {activeFolder === 'ALL'
            ? 'bg-main text-white-light-2 border-main'
            : 'bg-white-light-2 text-main-2 border-main-3 hover:bg-white-light-1'}"
        >
          SEMUA ({allFiles.length})
        </button>

        {#each folders as folder (folder)}
          {@const count = allFiles.filter((f) => f.folder === folder).length}
          <button
            type="button"
            onclick={() => (activeFolder = folder)}
            class="font-pixel-title px-3 py-2 text-[9px] uppercase border-2 cursor-pointer transition-none
              {activeFolder === folder
              ? 'bg-main text-white-light-2 border-main'
              : 'bg-white-light-2 text-main-2 border-main-3 hover:bg-white-light-1'}"
          >
            /{folder} ({count})
          </button>
        {/each}
      </div>
    {/if}
  </section>

  <!-- KONTEN UTAMA: DAFTAR FILE & TERMINAL PREVIEW -->
  {#if errorMessage}
    <div
      class="p-6 bg-white-light-3 border-4 border-main-3 pixel-box text-center space-y-3"
    >
      <p class="font-pixel-title text-xs text-main">{errorMessage}</p>
      <button
        type="button"
        onclick={loadRepositoryMap}
        class="font-pixel-title px-4 py-2 text-[9px] uppercase bg-main text-white-light-2 cursor-pointer"
      >
        Muat Ulang
      </button>
    </div>
  {:else}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- DAFTAR FILE TERPETA (4 KOLOM) -->
      <aside
        class="lg:col-span-4 bg-white-light-3 border-4 border-main-3 pixel-box overflow-hidden"
      >
        <div
          class="p-3.5 bg-main-1 text-white-light-2 border-b-4 border-main-3 flex items-center justify-between"
        >
          <span class="font-pixel-title text-[9px] uppercase">
            Daftar File ({visibleFiles.length})
          </span>
          <span class="font-mono text-[11px] text-gray-3">
            /{activeFolder}
          </span>
        </div>

        <div class="p-3 space-y-1.5 max-h-[460px] overflow-y-auto">
          {#if isLoading}
            <p class="font-pixel-body text-xs text-gray-1 p-4 text-center">
              Memetakan folder GitHub...
            </p>
          {:else if visibleFiles.length === 0}
            <p class="font-pixel-body text-xs text-gray-1 p-4 text-center">
              Tidak ada file .dr ditemukan.
            </p>
          {:else}
            {#each visibleFiles as file (file.path)}
              <button
                type="button"
                onclick={() => openFile(file)}
                class="w-full text-left px-3 py-2.5 border-2 flex items-center justify-between gap-2 cursor-pointer transition-none
                  {selectedFile?.path === file.path
                  ? 'bg-main text-white-light-2 border-main'
                  : 'bg-white-light-2 text-main-1 border-transparent hover:border-main-3 hover:bg-white-light-1'}"
              >
                <div class="min-w-0">
                  <div class="font-mono text-xs truncate font-semibold">
                    {file.name}
                  </div>
                  <div
                    class="font-mono text-[10px] truncate
                      {selectedFile?.path === file.path
                      ? 'text-gray-3'
                      : 'text-gray-1'}"
                  >
                    folder: /{file.folder}
                  </div>
                </div>

                <span
                  class="px-1.5 py-0.5 font-pixel-title text-[8px] uppercase shrink-0
                    {selectedFile?.path === file.path
                    ? 'bg-white-light-2 text-main'
                    : 'bg-gray-4 text-main'}"
                >
                  .DR
                </span>
              </button>
            {/each}
          {/if}
        </div>
      </aside>

      <!-- TERMINAL KODE GELAP (8 KOLOM) -->
      <!-- *Bgdar : nantik coba sama kan atau sesuikan dengan TerminalCOde COmponnnt   -->
      <div
        class="lg:col-span-8 bg-main text-white-light-1 border-4 border-main-3 pixel-box-light overflow-hidden"
      >
        <div
          class="p-4 bg-main-1 border-b-4 border-main-3 flex flex-wrap items-center justify-between gap-3"
        >
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-2.5 h-2.5 bg-gray-2 inline-block shrink-0"></span>
            <span class="w-2.5 h-2.5 bg-gray-3 inline-block shrink-0"></span>
            <span class="w-2.5 h-2.5 bg-white-light-2 inline-block shrink-0"
            ></span>
            <span class="font-mono text-xs text-white-light-2 truncate ml-1">
              {selectedFile ? selectedFile.path : "Pilih file .dr"}
            </span>
          </div>

          {#if selectedFile}
            <div class="flex items-center gap-2 shrink-0">
              <a
                href={selectedFile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="font-pixel-title px-2.5 py-1.5 text-[8px] uppercase bg-main-2 text-gray-4 border border-main-3 hover:text-white-light-2"
              >
                GitHub &gt;
              </a>

              <button
                type="button"
                onclick={copyCode}
                class="font-pixel-title px-2.5 py-1.5 text-[8px] uppercase border border-main-3 cursor-pointer transition-none
                  {copied
                  ? 'bg-white-light-2 text-main'
                  : 'bg-main-2 text-gray-4 hover:bg-main-3 hover:text-white-light-2'}"
              >
                {copied ? "TERSALIN!" : "SALIN"}
              </button>
            </div>
          {/if}
        </div>

        <!-- Area Konten Kode -->
        <div class="p-5 min-h-[380px] max-h-[540px] overflow-auto">
          {#if isLoadingCode}
            <p class="font-mono text-xs text-gray-3">Mengunduh isi kode...</p>
          {:else if selectedFile}
            <pre
              class="font-mono text-xs sm:text-sm text-white-light-2 leading-relaxed"><code
                >{fileContent}</code
              ></pre>
          {:else}
            <p class="font-pixel-body text-xs text-gray-3 leading-relaxed">
              Pilih salah satu file <code class="text-white-light-2">.dr</code> di
              sebelah kiri untuk melihat kodenya.
            </p>
          {/if}
        </div>
      </div>
    </div>
  {/if}
</div>
