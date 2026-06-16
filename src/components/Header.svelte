<script lang="ts">
  import { page } from "$app/stores";

  export let y: number;

  const tabs = [
    { name: 'WORK', link: '/work' },
    { name: 'TECH', link: '/tech' },
    { name: 'EXPERIENCE', link: '/experience' },
    { name: 'CONTACT', link: '/contact' }
  ];

  let isMenuOpen = false;

  function openResume() {
    window.open(
      "/assets/profile-pic (4).png", // Can link to resume PDF or details
      "_blank"
    );
  }
</script>

<header
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 {$page.url.pathname === '/' && y < 100 ? 'opacity-0 pointer-events-none py-6 bg-transparent border-b-transparent' : 'opacity-100 pointer-events-auto py-4 bg-[#070814]/90 backdrop-blur-md border-b border-violet-500/10'}"
>
  <nav class="max-w-7xl mx-auto flex items-center justify-between">
    <!-- Brand Logo -->
    <a href="/" class="flex items-center gap-1 font-sans text-lg tracking-wider font-semibold">
      <span class="text-white hover:text-violet-300 transition-colors">riteek</span>
      <span class="text-violet-400 font-bold">:</span>
      <span class="text-violet-300 hover:text-white transition-colors">rakesh</span>
    </a>

    <!-- Desktop Navigation Links -->
    <div class="hidden md:flex items-center gap-8">
      {#each tabs as tab}
        <a
          href={tab.link}
          class={`text-xs tracking-widest font-semibold transition-colors duration-200 hover:text-white relative py-1 ${
            $page.url.pathname === tab.link ? "text-white text-glow" : "text-[#8f92b2]"
          }`}
        >
          {tab.name}
          {#if $page.url.pathname === tab.link}
            <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-400 to-pink-400 rounded-full"></span>
          {/if}
        </a>
      {/each}
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-4">
      <!-- Terminal Icon Button -->
      <a
        href="https://github.com/Riteek712"
        target="_blank"
        rel="noopener noreferrer"
        class="hidden sm:flex items-center justify-center w-10 h-10 rounded-lg border border-violet-500/10 hover:border-violet-500/30 text-violet-400 hover:text-white bg-slate-900/50 hover:bg-slate-900/80 transition-all duration-200"
        aria-label="GitHub profile"
      >
        <i class="fa-solid fa-terminal text-sm" />
      </a>

      <!-- Resume Button -->
      <button
        type="button"
        on:click={openResume}
        class="hidden sm:inline-flex items-center rounded-lg bg-violet-500 hover:bg-violet-400 px-5 py-2 text-xs font-semibold tracking-wider text-white shadow-md shadow-violet-500/10 hover:shadow-violet-500/20 active:scale-95 transition-all duration-200"
      >
        RESUME
      </button>

      <!-- Mobile Menu Toggle Button -->
      <button
        type="button"
        class="inline-flex md:hidden items-center justify-center w-10 h-10 rounded-lg border border-violet-500/10 hover:border-violet-500/30 text-violet-400 hover:text-white bg-slate-900/50 transition-colors"
        on:click={() => (isMenuOpen = !isMenuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={isMenuOpen}
      >
        <div class="space-y-1.5">
          <span class={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span class={`block h-0.5 w-5 rounded-full bg-current transition-opacity duration-300 ${isMenuOpen ? "opacity-0" : ""}`} />
          <span class={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </div>
      </button>
    </div>
  </nav>

  <!-- Mobile Dropdown Navigation -->
  {#if isMenuOpen}
    <div class="md:hidden mt-4 pt-4 border-t border-violet-500/10 bg-[#070814]/95 backdrop-blur-lg rounded-xl p-4 flex flex-col gap-4 animate-slide-up">
      {#each tabs as tab}
        <a
          href={tab.link}
          class={`text-sm tracking-widest font-semibold py-2 ${
            $page.url.pathname === tab.link ? "text-white" : "text-[#8f92b2]"
          }`}
          on:click={() => (isMenuOpen = false)}
        >
          {tab.name}
        </a>
      {/each}

      <div class="flex items-center justify-between pt-2 border-t border-violet-500/5">
        <a
          href="https://github.com/Riteek712"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center w-10 h-10 rounded-lg border border-violet-500/10 text-violet-400 hover:text-white bg-slate-900/50"
        >
          <i class="fa-solid fa-terminal" />
        </a>

        <button
          type="button"
          on:click={() => {
            openResume();
            isMenuOpen = false;
          }}
          class="inline-flex items-center rounded-lg bg-violet-500 px-5 py-2 text-xs font-semibold tracking-wider text-white"
        >
          RESUME
        </button>
      </div>
    </div>
  {/if}
</header>
