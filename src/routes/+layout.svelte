<script lang="ts">
  import "../app.css";
  import Footer from "../components/Footer.svelte";
  import Header from "../components/Header.svelte";
  import Loader from "../components/Loader.svelte";
  import { loaderFinished } from "../lib/stores";
  import { writable } from "svelte/store";
  import { fade } from "svelte/transition";
  import { tick } from "svelte";
  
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

  // Define metadata store
  const metadata = writable({
    title: "Riteek Rakesh | Product Engineer & Software Architect",
    description: "Product Engineer and Software Architect specializing in scalable backend infrastructures, custom AI workflows, and high-performance user experiences. Proficient in Go, Node.js, Python, and AWS.",
    image: "https://www.riteekrakesh.tech/assets/profile-pic%20(4).png",
    url: "https://riteekrakesh.tech/"
  });
</script>

<svelte:head>
  <!-- Basic Meta Tags -->
  <title>Riteek Rakesh | Product Engineer & Software Architect</title>
  <meta name="title" content="Riteek Rakesh | Product Engineer & Software Architect" />
  <meta name="description" content="Product Engineer and Software Architect specializing in scalable backend infrastructures, custom AI workflows, and high-performance user experiences. Proficient in Go, Node.js, Python, and AWS." />

  <!-- Open Graph / LinkedIn -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://riteekrakesh.tech/" />
  <meta property="og:title" content="Riteek Rakesh | Product Engineer & Software Architect" />
  <meta property="og:description" content="Product Engineer and Software Architect specializing in scalable backend infrastructures, custom AI workflows, and high-performance user experiences." />
  <meta property="og:image" content="https://www.riteekrakesh.tech/assets/profile-pic%20(4).png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <!-- Twitter Card / Social Media -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="https://riteekrakesh.tech/" />
  <meta name="twitter:title" content="Riteek Rakesh | Product Engineer & Software Architect" />
  <meta name="twitter:description" content="Product Engineer and Software Architect specializing in scalable backend infrastructures, custom AI workflows, and high-performance user experiences." />
  <meta name="twitter:image" content="https://www.riteekrakesh.tech/assets/profile-pic%20(4).png" />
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
  
  {#if data.url !== '/work'}
    <Footer/>
  {/if}
</div>

<svelte:window bind:scrollY={y} bind:innerHeight bind:innerWidth/>