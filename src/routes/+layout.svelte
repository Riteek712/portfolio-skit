<script lang="ts">
  import "../app.css";
  import Footer from "../components/Footer.svelte";
  import Header from "../components/Header.svelte";
  import Loader from "../components/Loader.svelte";
  import { loaderFinished } from "../lib/stores";
  import { fade } from "svelte/transition";
  import { tick } from "svelte";
  import { page } from "$app/stores";
  import { SITE_URL, DEFAULT_OG_IMAGE } from "$lib/seo";
  
  export let data: { url: string };

  let y: number;
  let innerHeight = 0;
  let innerWidth = 0;

  function goTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleIntroEnd() {
    if (typeof window !== "undefined") {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      await tick();
      ScrollTrigger.refresh();
      console.log("[Layout] Page transition finished. ScrollTrigger refreshed.");
    }
  }

  $: canonicalUrl = `${SITE_URL}${$page.url.pathname === "/" ? "/" : $page.url.pathname}`;
</script>

<svelte:head>
  <link rel="canonical" href={canonicalUrl} />
  <meta name="robots" content="index, follow" />
  <meta name="author" content="Riteek Rakesh" />
  <meta property="og:site_name" content="Riteek Rakesh" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:image" content={DEFAULT_OG_IMAGE} />
  <meta property="og:image:alt" content="Riteek Rakesh - AI & GTM Engineer" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:creator" content="@RiteekRakesh" />
  <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
</svelte:head>

<Loader />

<div 
  class="relative dotted-bg min-h-screen w-full flex flex-col selection:bg-violet-500/30 selection:text-white"
  style={!$loaderFinished ? "height: 100vh; overflow: hidden;" : ""}
>
  <!-- Scroll To Top Button -->
  {#if y > 300}
    <div class="fixed bottom-8 right-8 z-50 animate-fade-in">
      <button
        on:click={goTop}
        class="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-900/80 border border-violet-500/20 text-violet-400 hover:text-white hover:border-violet-400 backdrop-blur-md transition-all duration-300 shadow-lg cursor-pointer"
        aria-label="Scroll to top"
      >
        <i class="fa-solid fa-arrow-up text-lg"/>
      </button>
    </div>
  {/if}
  
  <Header {y}/>
  
  {#key data.url}
    <div 
      in:fade={{ duration: 200, delay: 200 }} 
      out:fade={{ duration: 200 }} 
      on:introend={handleIntroEnd}
      class="flex-grow flex flex-col"
    >
      <slot/>
    </div>
  {/key}
  
  <Footer/>
</div>

<svelte:window bind:scrollY={y} bind:innerHeight bind:innerWidth/>