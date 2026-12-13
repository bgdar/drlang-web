<script lang="ts">
  import { syntaxRules } from "../../../data/blog/sections/syntax";
  import type { BlogPost } from "../../../type/blog/type";

  let {
    posts = [],
    searchQuery = "",
  }: {
    posts?: BlogPost[];
    searchQuery?: string;
  } = $props();

  let copiedIndex = $state<number | null>(null);

  // Filter aturan sintaks jika user mengetik di kolom pencarian
  let filteredRules = $derived(
    syntaxRules.filter(
      (rule) =>
        rule.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rule.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rule.code.toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );

  function copyCode(code: string, index: number) {
    navigator.clipboard.writeText(code);
    copiedIndex = index;
    setTimeout(() => {
      copiedIndex = null;
    }, 1500);
  }
</script>

<div class="space-y-10">
  <section
    class="p-6 sm:p-8 bg-white-light-3 border-4 border-main-3 pixel-box space-y-4"
  >
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span
        class="px-2.5 py-1 bg-main text-white-light-2 font-pixel-title text-[9px] uppercase"
      >
        &gt; SYNTAX_SPECIFICATION // _STYLE_
      </span>
      <span class="font-mono text-xs text-gray-1"> 5 Aturan Utama </span>
    </div>

    <h3 class="font-pixel-title text-lg sm:text-2xl text-main leading-snug">
      Aturan Gaya Penulisan (Code Style)
    </h3>

    <p
      class="font-pixel-body text-xs sm:text-sm text-main-3 leading-relaxed max-w-3xl"
    >
      Dr Lang dirancang agar bersih, mudah dibaca, dan minim simbol berlebih.
      Berikut adalah standar penulisan sintaks dasar yang berlaku di seluruh
      kode sumber.
    </p>

    <!-- RINGKASAN CHEATSHEET CEPAT -->
    <div class="pt-3 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
      <div class="p-3 bg-white-light-2 border-2 border-main-3 text-center">
        <span class="block font-pixel-title text-xs text-main">4 Spasi</span>
        <span class="font-pixel-body text-[10px] text-gray-1">Indentasi</span>
      </div>
      <div class="p-3 bg-white-light-2 border-2 border-main-3 text-center">
        <span class="block font-pixel-title text-xs text-main">:</span>
        <span class="font-pixel-body text-[10px] text-gray-1">Buka Scope</span>
      </div>
      <div class="p-3 bg-white-light-2 border-2 border-main-3 text-center">
        <span class="block font-pixel-title text-xs text-main">-&gt;</span>
        <span class="font-pixel-body text-[10px] text-gray-1">Return Type</span>
      </div>
      <div class="p-3 bg-white-light-2 border-2 border-main-3 text-center">
        <span class="block font-pixel-title text-xs text-main">No ;</span>
        <span class="font-pixel-body text-[10px] text-gray-1">
          Tanpa Semicolon
        </span>
      </div>
      <div
        class="col-span-2 sm:col-span-1 p-3 bg-white-light-2 border-2 border-main-3 text-center"
      >
        <span class="block font-pixel-title text-[10px] text-main">
          snake / Camel
        </span>
        <span class="font-pixel-body text-[10px] text-gray-1">
          Penamaan Bebas
        </span>
      </div>
    </div>
  </section>

  <!-- DAFTAR ATURAN SINTAKS & CONTOH KODE -->
  <section class="space-y-6">
    {#each filteredRules as rule, idx (rule.badge)}
      <article
        class="bg-white-light-3 border-4 border-main-3 pixel-box overflow-hidden"
      >
        <div class="p-6 space-y-3 border-b-4 border-main-3">
          <span
            class="inline-block px-2.5 py-1 bg-main-1 text-white-light-2 font-pixel-title text-[9px] uppercase"
          >
            {rule.badge}
          </span>

          <h4
            class="font-pixel-title text-sm sm:text-base text-main leading-snug"
          >
            {rule.title}
          </h4>

          <p class="font-pixel-body text-xs text-main-3 leading-relaxed">
            {rule.summary}
          </p>
        </div>

        <!-- Bagian Terminal Kode Gelap (--color-main) -->
        <!-- *Bgdar : ini  biar cocok akan mengguakan TerminalCode component nantiknya  -->
        <div class="bg-main text-white-light-1 p-5 space-y-3">
          <div
            class="flex items-center justify-between pb-2 border-b-2 border-main-2"
          >
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 bg-gray-2 inline-block"></span>
              <span class="w-2.5 h-2.5 bg-gray-3 inline-block"></span>
              <span class="w-2.5 h-2.5 bg-white-light-2 inline-block"></span>
              <span class="font-mono text-[11px] text-gray-3 ml-2">
                example.dr
              </span>
            </div>

            <button
              type="button"
              onclick={() => copyCode(rule.code, idx)}
              class="font-pixel-title px-2.5 py-1 text-[8px] uppercase border border-main-3 cursor-pointer transition-none
                {copiedIndex === idx
                ? 'bg-white-light-2 text-main'
                : 'bg-main-2 text-gray-4 hover:bg-main-3 hover:text-white-light-2'}"
            >
              {copiedIndex === idx ? "TERSALIN!" : "SALIN KODE"}
            </button>
          </div>

          <pre
            class="font-mono text-xs sm:text-sm text-white-light-2 overflow-x-auto leading-relaxed"><code
              >{rule.code}</code
            ></pre>
        </div>
      </article>
    {/each}
  </section>

  <!-- ARTIKEL TERKAIT DI SECTION SYNTAX (Jika ada data di mainPostsBlog) -->
  {#if posts.length > 0}
    <section class="space-y-4 pt-4 border-t-4 border-main-3">
      <h4 class="font-pixel-title text-xs sm:text-sm text-main-1 uppercase">
        &gt; Artikel &amp; Catatan Rilis Terkait Syntax ({posts.length})
      </h4>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        {#each posts as post (post.slug)}
          <article
            class="p-6 bg-white-light-3 border-4 border-main-3 pixel-box flex flex-col justify-between gap-4 hover:border-main"
          >
            <div class="space-y-2">
              <div
                class="flex items-center justify-between text-xs font-mono text-gray-1"
              >
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
              <h5 class="font-pixel-title text-sm text-main-1 leading-snug">
                <a href="/blog/{post.slug}" class="hover:underline">
                  {post.title}
                </a>
              </h5>
              <p class="font-pixel-body text-xs text-main-3 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div class="pt-3 border-t-2 border-white-light-1 flex justify-end">
              <a
                href="/blog/{post.slug}"
                class="font-pixel-title px-3 py-2 text-[9px] uppercase bg-white-light-2 text-main border-2 border-main hover:bg-main hover:text-white-light-2"
              >
                Baca Artikel &gt;
              </a>
            </div>
          </article>
        {/each}
      </div>
    </section>
  {/if}
</div>
