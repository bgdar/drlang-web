<script lang="ts">
  import Example from "../lib/components/blog/sections/example.svelte";
  import Syntax from "../lib/components/blog/sections/syntax.svelte";
  import TechStack from "../lib/components/blog/sections/techStack.svelte";
  import { mainPostsBlog } from "../lib/data/blog/blog";
  import { TagDataBlog, type TagSectionsBlog } from "../lib/type/blog/type";

  let selectedTag = $state<TagSectionsBlog>("All");
  let searchQuery = $state("");

  let featuredPost = $derived(
    mainPostsBlog.find((p) => p.featured) ?? mainPostsBlog[0],
  );

  let filteredPosts = $derived(
    mainPostsBlog.filter((post) => {
      const matchTag = selectedTag === "All" || post.tag === selectedTag;
      const matchSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchTag && matchSearch;
    }),
  );

  let availableSections = $derived(
    TagDataBlog.filter((tag) => tag !== "All") as TagSectionsBlog[],
  );
  // Hitung jumlah artikel per kategori secara dinamis
  function getPostCount(tag: TagSectionsBlog) {
    return mainPostsBlog.filter((p) => p.tag === tag).length;
  }
</script>

<div class="theme-pixel min-h-screen bg-white-light-2 text-main py-12 px-6">
  <div class="max-w-5xl mx-auto space-y-10">
    <header class="pb-6 border-b-4 border-main-3">
      <div
        class="inline-block px-3 py-1 mb-4 bg-main text-white-light-2 border-2 border-main-3"
      >
        <span class="font-pixel-title text-[10px] tracking-wider uppercase">
          &gt; Dev_Blog &amp; Changelog
        </span>
      </div>

      <h1
        class="font-pixel-title text-2xl sm:text-4xl text-main mb-4 leading-snug drop-shadow-[3px_3px_0_var(--color-gray-4)]"
      >
        Blog &amp; Artikel
      </h1>
      <p
        class="font-pixel-body text-gray-1 text-xs sm:text-sm leading-relaxed max-w-2xl"
      >
        Catatan rilis terbaru, panduan teknis, dan cerita di balik pengembangan
        bahasa pemrograman Dr Lang.
      </p>
    </header>

    {#if selectedTag === "All" && featuredPost}
      <article
        class="p-6 sm:p-8 bg-main text-white-light-1 border-4 border-main-3 pixel-box-light space-y-5"
      >
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span
              class="px-2.5 py-1 bg-white-light-2 text-main font-pixel-title text-[9px] uppercase"
            >
              FEATURED
            </span>
            <span
              class="px-2.5 py-1 bg-main-2 text-gray-4 border border-main-3 font-pixel-title text-[9px] uppercase"
            >
              {featuredPost.tag}
            </span>
          </div>
        </div>

        <h2
          class="font-pixel-title text-base sm:text-xl text-white-light-2 leading-relaxed"
        >
          {featuredPost.title}
        </h2>

        <p
          class="font-pixel-body text-xs sm:text-sm text-gray-3 leading-relaxed max-w-3xl"
        >
          {featuredPost.excerpt}
        </p>

        <div
          class="pt-2 flex flex-wrap items-center justify-between gap-4 border-t-2 border-main-2"
        >
          <span class="font-pixel-body text-xs text-gray-2">
            Oleh: <strong class="text-white-light-1">
              {featuredPost.author}
            </strong>
          </span>

          <a
            href="/blog/{featuredPost.slug}"
            class="font-pixel-title px-5 py-3 text-[10px] uppercase bg-white-light-2 text-main border-2 border-main pixel-btn"
          >
            Baca Selengkapnya &gt;
          </a>
        </div>
      </article>
    {/if}

    <section
      class="p-4 sm:p-5 bg-white-light-3 border-4 border-main-3 pixel-box flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4"
    >
      <div class="flex flex-wrap gap-2">
        {#each TagDataBlog as tag (tag)}
          <button
            onclick={() => (selectedTag = tag as TagSectionsBlog)}
            class="font-pixel-title px-3.5 py-2 text-[10px] uppercase cursor-pointer transition-none
              {selectedTag === tag
              ? 'bg-main text-white-light-2 border-2 border-main shadow-[3px_3px_0_0_var(--color-gray-1)]'
              : 'bg-white-light-2 text-main-2 hover:bg-white-light-1 border-2 border-main-3'}"
          >
            {tag}
          </button>
        {/each}
      </div>

      <div class="w-full md:w-64">
        <input
          type="text"
          bind:value={searchQuery}
          placeholder="Cari artikel..."
          class="pixel-input w-full px-3.5 py-2 bg-white-light-2 text-main font-pixel-body text-xs placeholder:text-gray-2 focus:bg-white-light-3"
        />
      </div>
    </section>

    <!-- KONTEN DINAMIS -->
    {#if selectedTag === "All"}
      <!-- GRID 3-4 KOLOM PILIHAN SECTION DARI TagDataBlog -->
      <div class="space-y-4">
        <div
          class="flex items-center justify-between border-b-2 border-gray-4 pb-2"
        >
          <h2 class="font-pixel-title text-xs text-main-1 uppercase">
            &gt; Pilih Section Halaman
          </h2>
          <span class="font-mono text-xs text-gray-1">
            {availableSections.length} Section
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {#each availableSections as section, index (section)}
            <button
              type="button"
              onclick={() => (selectedTag = section)}
              class="text-left p-5 bg-white-light-3 border-4 border-main-3 pixel-box flex flex-col justify-between gap-5 hover:border-main hover:bg-white-light-1 cursor-pointer transition-none group"
            >
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span
                    class="px-2 py-0.5 bg-main text-white-light-2 font-pixel-title text-[8px] uppercase"
                  >
                    SEC_0{index + 1}
                  </span>
                  <span class="font-mono text-[11px] text-gray-1">
                    {getPostCount(section)} Artikel
                  </span>
                </div>

                <h3
                  class="font-pixel-title text-sm text-main group-hover:underline leading-snug"
                >
                  {section}
                </h3>
              </div>

              <div
                class="pt-3 border-t-2 border-gray-4 flex items-center justify-between w-full"
              >
                <span class="font-pixel-title text-[9px] text-gray-1 uppercase">
                  Buka
                </span>
                <span
                  class="px-2 py-1 bg-main text-white-light-2 font-pixel-title text-[9px] group-hover:bg-main-2"
                >
                  &gt;
                </span>
              </div>
            </button>
          {/each}
        </div>
      </div>
    {:else}
      <!-- RENDER KOMPONEN SECTION YANG AKTIF -->
      <div class="space-y-6">
        <div
          class="p-4 bg-main-1 text-white-light-2 border-4 border-main-3 flex flex-wrap items-center justify-between gap-4"
        >
          <div class="flex items-center gap-3">
            <span
              class="px-2.5 py-1 bg-white-light-2 text-main font-pixel-title text-[9px] uppercase"
            >
              SECTION AKTIF
            </span>
            <h2
              class="font-pixel-title text-sm sm:text-base text-white-light-2"
            >
              {selectedTag}
            </h2>
          </div>

          <button
            type="button"
            onclick={() => (selectedTag = "All")}
            class="font-pixel-title px-3.5 py-2 text-[9px] uppercase bg-white-light-2 text-main border-2 border-main hover:bg-gray-4 cursor-pointer transition-none"
          >
            &lt; Semua Section
          </button>
        </div>

        {#if selectedTag === "Syntax"}
          <Syntax posts={filteredPosts} {searchQuery} />
        {:else if selectedTag === "Example"}
          <Example posts={filteredPosts} {searchQuery} />
        {:else if selectedTag === "Tech Stack"}
          <TechStack posts={filteredPosts} {searchQuery} />
        {/if}
      </div>
    {/if}
  </div>
</div>
