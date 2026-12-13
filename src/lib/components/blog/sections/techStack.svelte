<script lang="ts">
  import { techStacksBlogs } from "../../../data/blog/sections/techStack";
  import type { BlogPost } from "../../../type/blog/type";

  let {
    posts = [],
    searchQuery = "",
  }: {
    posts?: BlogPost[];
    searchQuery?: string;
  } = $props();

  let filteredStacks = $derived(
    techStacksBlogs.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.startVersion.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.desc.toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );
</script>

<div class="space-y-12">
  <!-- GRID 2 KOLOM KARTU TECH STACK + NOTION DOCS BOOKMARK -->
  {#if filteredStacks.length === 0}
    <div
      class="p-8 bg-white-light-3 border-4 border-main-3 pixel-box text-center space-y-2"
    >
      <p class="font-pixel-title text-xs text-main-1">
        Teknologi Tidak Ditemukan
      </p>
      <p class="font-pixel-body text-xs text-gray-1">
        Tidak ada komponen stack yang cocok dengan kata kunci "{searchQuery}".
      </p>
    </div>
  {:else}
    <section class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      {#each filteredStacks as stack (stack.code)}
        <article
          class="p-6 bg-white-light-3 border-4 border-main-3 pixel-box flex flex-col justify-between gap-5 hover:border-main transition-none"
        >
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span
                class="px-2.5 py-1 bg-main text-white-light-2 font-pixel-title text-[9px] uppercase"
              >
                {stack.code}
              </span>

              <span
                class="px-2.5 py-1 bg-white-light-1 text-main border-2 border-main-3 font-mono text-[11px] font-semibold"
              >
                Start: {stack.startVersion}
              </span>
            </div>

            <div class="space-y-1.5">
              <h3
                class="font-pixel-title text-base sm:text-lg text-main leading-snug"
              >
                {stack.name}
              </h3>
              <p class="font-mono text-xs text-gray-1 font-semibold">
                {stack.role}
              </p>
            </div>

            <p class="font-pixel-body text-xs text-main-3 leading-relaxed">
              {stack.desc}
            </p>
          </div>

          <div class="space-y-4 pt-2">
            <a
              href={stack.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="block bg-white-light-2 border-2 border-main-3 hover:border-main hover:bg-white-light-1 transition-none group overflow-hidden"
            >
              <div class="flex items-stretch justify-between">
                <div class="p-3 min-w-0 flex-1 space-y-1.5">
                  <div class="flex items-center gap-1.5">
                    <span
                      class="px-1.5 py-0.5 bg-main text-white-light-2 font-pixel-title text-[7px] uppercase"
                    >
                      OFFICIAL DOCS
                    </span>
                    <span class="font-mono text-[10px] text-gray-1 truncate">
                      {stack.docsDomain}
                    </span>
                  </div>

                  <p
                    class="font-pixel-title text-[10px] sm:text-[11px] text-main-1 group-hover:underline truncate"
                  >
                    {stack.docsTitle}
                  </p>
                </div>

                <div
                  class="w-24 bg-white-light-3 border-l-2 border-main-3 flex flex-col items-center justify-center gap-2 p-2.5 shrink-0 group-hover:bg-white-light-1 transition-none"
                >
                  <img
                    src={stack.docsIcon}
                    alt="{stack.name} docs icon"
                    class="w-9 h-9 object-contain pixel-art"
                    loading="lazy"
                  />
                  <span class="font-pixel-title text-[8px] text-main">
                    OPEN &gt;
                  </span>
                </div>
              </div>
            </a>

            <div
              class="pt-3 border-t-2 border-gray-4 flex flex-wrap items-center justify-between gap-2"
            >
              <span class="font-pixel-title text-[8px] text-gray-1 uppercase">
                START_VERSION
              </span>
              <code
                class="font-mono text-[11px] text-main bg-white-light-2 px-2 py-0.5 border border-gray-4"
              >
                {stack.startVersion}
              </code>
            </div>
          </div>
        </article>
      {/each}
    </section>
  {/if}

  <!-- ARTIKEL TERKAIT TECH STACK  -->
  {#if posts.length > 0}
    <section class="space-y-4 pt-6 border-t-4 border-main-3">
      <h4 class="font-pixel-title text-xs sm:text-sm text-main-1 uppercase">
        &gt; Catatan Teknis Terkait ({posts.length})
      </h4>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        {#each posts as post (post.title)}
          <article
            class="p-6 bg-white-light-3 border-4 border-main-3 pixel-box flex flex-col justify-between gap-4 hover:border-main"
          >
            <div class="space-y-2">
              <span
                class="inline-block px-2 py-0.5 bg-main text-white-light-2 font-pixel-title text-[8px] uppercase"
              >
                {post.tag}
              </span>
              <h5 class="font-pixel-title text-sm text-main-1 leading-snug">
                {post.title}
              </h5>
              <p class="font-pixel-body text-xs text-main-3 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          </article>
        {/each}
      </div>
    </section>
  {/if}
</div>
