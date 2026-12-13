<script lang="ts">
  import { Terminal } from "@lucide/svelte";
  import Footer from "../lib/components/footer.svelte";
  import { features, languageStyle } from "../lib/data";

  import Favicon from "../../public/favicon.ico";

  import { langState } from "../lib/language";
  import { LANG_KEYS } from "../lib/type/language";

  // import GearAnimation from "../icon/gear-animation.svelte";
  import { pagesName, type PropsGlobal } from "../lib/type/pagesLink";

  const { handleChangePage }: PropsGlobal = $props();

  let copied = $state(false);

  const codeSnippet = `call std.drout
drout.log("hellow word")`;

  function copyCode() {
    navigator.clipboard.writeText(codeSnippet);
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }
</script>

<section
  id="center"
  class="font-pixel-body py-20 px-6 bg-main-1 border-b-4 border-main-2 relative overflow-hidden"
>
  <div
    class="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(var(--color-gray-3)_1px,transparent_1px)] [background-size:16px_16px]"
  ></div>

  <div
    class="z-10 relative max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-y-16 md:gap-y-24 gap-x-12"
  >
    <div class="order-2 md:order-1 text-center md:text-left">
      <div class="inline-block px-3 py-1 mb-4 bg-main border-2 border-gray-1">
        <span
          class="font-pixel-title text-xs text-white-light-3 tracking-wider"
        >
          Dr <span class="text-gray-3">Lang</span>
        </span>
      </div>

      <div
        class="font-pixel-title text-3xl sm:text-5xl tracking-wider space-y-3 leading-tight"
      >
        <p class="text-white-light-2 drop-shadow-[4px_4px_0_var(--color-main)]">
          Simple
        </p>
        <p class="text-gray-2 text-base sm:text-xl">- And -</p>
        <p class="text-gray-4 drop-shadow-[4px_4px_0_var(--color-main)]">
          Fast
        </p>
      </div>

      <p
        class="mt-6 max-w-md mx-auto md:mx-0 text-xs sm:text-sm text-gray-3 leading-relaxed"
      >
        {$langState.t(LANG_KEYS.INDEX.HERO_DESCRIPTION)}
      </p>

      <div class="mt-8">
        <button
          onclick={() => handleChangePage(pagesName.Docs)}
          class="font-pixel-title px-6 py-4 text-xs uppercase text-main bg-white-light-2 hover:bg-white-light-1 border-2 border-main pixel-btn transition-none cursor-pointer"
        >
          &gt; {$langState.t(LANG_KEYS.INDEX.STARTED)}
        </button>
      </div>
    </div>

    <div class="order-1 md:order-2 flex justify-center md:justify-end w-full">
      <div
        class="w-full max-w-md p-6 sm:p-8 bg-main border-4 border-main-3 pixel-box-light flex items-center justify-center"
      >
        <img
          src={Favicon}
          alt="Dr Lang Icon"
          class="w-40 h-40 sm:w-56 sm:h-56 object-contain pixel-art"
        />
      </div>
    </div>

    <!-- BARIS 2  -->
    <div class="order-3 flex justify-center md:justify-start w-full">
      <div
        class="w-full max-w-md p-6 sm:p-8 bg-main border-4 border-main-3 pixel-box-light flex flex-col items-center justify-center gap-4 min-h-60"
      >
        <Terminal
          class="w-28 h-28 sm:w-36 sm:h-36 text-white-light-2"
          strokeWidth={1.5}
        />
        <span
          class="font-pixel-title text-xs text-gray-3 tracking-widest uppercase"
        >
          Clean Syntax
        </span>
      </div>
    </div>

    <div class="order-4 flex justify-center md:justify-end w-full">
      <div
        id="hello-world"
        class="w-full max-w-md bg-main border-4 border-main-3 pixel-box-light"
      >
        <div
          class="bg-main-2 px-4 py-3 flex items-center justify-between border-b-4 border-main-3"
        >
          <div class="flex items-center gap-2">
            <div class="w-3.5 h-3.5 bg-gray-2 border-2 border-main"></div>
            <div class="w-3.5 h-3.5 bg-gray-3 border-2 border-main"></div>
            <div class="w-3.5 h-3.5 bg-gray-4 border-2 border-main"></div>
          </div>
          <span
            class="font-pixel-title text-[10px] text-gray-4 tracking-wider uppercase"
          >
            main.dr
          </span>
        </div>
        <div
          class="p-5 sm:p-6 text-white-light-1 font-pixel-body text-xs sm:text-sm overflow-x-auto"
        >
          <div
            class="bg-main-1 p-4 sm:p-5 border-4 border-main-3 shadow-[4px_4px_0_0_var(--color-main-2)]"
          >
            <pre
              class="font-mono text-xs sm:text-sm text-white-light-1 overflow-x-auto whitespace-pre leading-relaxed">call std.drout
drout.log("hellow word")</pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="font-pixel-body ticks bg-main-1 py-20 border-b-4 border-main-2">
  <div class="max-w-5xl mx-auto px-6 space-y-16">
    <header
      class="max-w-2xl mx-auto flex flex-col items-center text-center space-y-4"
    >
      <h2
        class="font-pixel-title text-2xl sm:text-3xl md:text-4xl text-white-light-3 leading-snug tracking-wide"
      >
        Fitur
        <span
          class="bg-linear-to-r from-gray-2 to-gray-4 bg-clip-text text-transparent"
        >
          Utama
        </span>
      </h2>

      <p class="font-pixel-body text-xs sm:text-sm text-gray-3 leading-relaxed">
        Dirancang untuk performa tinggi, sintaks yang bersih, dan kontrol penuh
        atas sistem dalam pengembangan perangkat lunak modern.
      </p>
    </header>

    <!-- grid daftar fitur -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch">
      {#each features as feature}
        {@const Icon = feature.icon}
        <div
          class="flex flex-col items-center text-center h-full group transition-none"
        >
          <div
            class="mb-5 text-white-light-2 group-hover:text-gray-4 group-hover:-translate-y-1 transition-none"
          >
            <Icon class="w-9 h-9" strokeWidth={1.5} />
          </div>

          <h3
            class="w-full min-h-[3.25rem] flex items-center justify-center font-pixel-title text-xs sm:text-sm text-white-light-1 mb-4 px-4 py-2.5 bg-main border-2 border-main-3 group-hover:border-white-light-1 pixel-box leading-snug transition-none"
          >
            {feature.title}
          </h3>

          <p class="text-xs text-gray-3 leading-relaxed flex-1">
            {feature.desc}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="w-full py-16 px-6 bg-main text-white-light-2">
  <div
    class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
  >
    <div class="lg:col-span-7 flex flex-col gap-6">
      {#each languageStyle as item, i}
        <div class="relative flex items-center {item.indentClass}">
          {#if i > 0}
            <div
              class="hidden md:block absolute -left-8 -top-6 w-8 h-[calc(50%+1.5rem)] border-l-2 border-b-2 border-[var(--color-gray-1)] rounded-bl-md pointer-events-none"
              aria-hidden="true"
            ></div>
          {/if}

          <div
            class="relative w-full max-w-md p-5 border border-main-3 shadow-lg transition-all duration-300 hover:border-color-gray-2"
            style="background: var(--background-gradient-main-light);"
          >
            <div class="flex items-start gap-4">
              <div
                class="p-2.5 rounded-lg bg-main border border-main-3 text-[var-light-1 shrink-0"
              >
                <item.icon class="w-5 h-5" />
              </div>
              <div>
                <h3 class="text-base font-semibold text-white-light-3">
                  {item.title}
                </h3>
                <p
                  class="mt-1 text-sm leading-relaxed text-[var(--color-gray-4)]"
                >
                  {item.desc}
                </p>
              </div>
            </div>

            {#if i === 0}
              <div
                class="hidden md:block absolute -right-10 top-1/2 w-10 h-10 border-t-2 border-r-2 border-gray-1 rounded-tr-md pointer-events-none"
                aria-hidden="true"
              ></div>
            {:else if i === 1}
              <div
                class="hidden md:block absolute -right-14 top-1/2 w-14 h-12 border-t-2 border-[var(--color-gray-1)] pointer-events-none"
                aria-hidden="true"
              >
                <span
                  class="block w-0.5 h-full mx-auto bg-[var(--color-gray-1)]"
                ></span>
              </div>
            {/if}
          </div>
        </div>
      {/each}
    </div>

    <div class="lg:col-span-5 flex flex-col justify-center lg:pl-8 text-left">
      <span
        class="text-xs font-mono uppercase tracking-widest text-[var(--color-gray-3)] mb-2"
      >
        Syntax Paradigm
      </span>

      <h2
        class="font-pixel-title text-2xl sm:text-4xl md:text-5xl text-white-light-3 leading-snug tracking-wide"
      >
        Language <br />
        <span
          class="inline-block mt-2 bg-linear-to-r from-gray-2 to-gray-4 bg-clip-text text-transparent drop-shadow-[3px_3px_0_var(--color-main)]"
        >
          Style
        </span>
      </h2>

      <!-- <p class="mt-4 text-sm md:text-base text-[var(--color-gray-3)] max-w-sm leading-relaxed"> -->
      <!--   Designed with strict 4-space indentation and clean line breaks so every block mirrors the visual hierarchy of your logic. -->
      <!-- </p> -->
    </div>
  </div>
</section>

<Footer />
