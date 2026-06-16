<script lang="ts">
  import { onMount } from "svelte";
  import InteractiveHands from "./InteractiveHands.svelte";
  import { loaderFinished } from "../../lib/stores";

  let ctx: any;

  onMount(() => {
    let isMounted = true;
    let hasAnimated = false;
    let unsubscribe: () => void;

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!isMounted) return;

      const runHeroAnimation = () => {
        if (hasAnimated || !isMounted) return;
        hasAnimated = true;

        ctx = gsap.context(() => {
          const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

          // Initial load entry animations
          tl.fromTo(".canvas-wrapper",
            { opacity: 0 },
            { opacity: 1, duration: 1.8 }
          )
          .fromTo(".minimal-header-col", 
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
            "-=1.2"
          )
          .fromTo(".hero-name-left", 
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 1.0 },
            "-=0.9"
          )
          .fromTo(".hero-name-right", 
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 1.0 },
            "-=1.0"
          )
          .fromTo(".scroll-hint-wrapper",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.6 },
            "-=0.6"
          );

          // Philosophy Section reveals
          gsap.fromTo(".philosophy-card-left",
            { opacity: 0, x: -30 },
            {
              opacity: 1,
              x: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#philosophy",
                start: "top 85%",
                toggleActions: "play none none none"
              }
            }
          );

          gsap.fromTo(".philosophy-card-right",
            { opacity: 0, x: 30 },
            {
              opacity: 1,
              x: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#philosophy",
                start: "top 85%",
                toggleActions: "play none none none"
              }
            }
          );

          gsap.fromTo(".philosophy-circle",
            { opacity: 0, scale: 0.6 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              ease: "back.out(1.5)",
              scrollTrigger: {
                trigger: "#philosophy",
                start: "top 85%",
                toggleActions: "play none none none"
              }
            }
          );

          gsap.fromTo(".philosophy-showcase",
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".philosophy-showcase",
                start: "top 90%",
                toggleActions: "play none none none"
              }
            }
          );
        });
      };

      // Subscribe reactively to loaderFinished store
      unsubscribe = loaderFinished.subscribe(finished => {
        if (finished && isMounted) {
          runHeroAnimation();
        }
      });
    };

    init();

    return () => {
      isMounted = false;
      if (unsubscribe) unsubscribe();
      if (ctx) ctx.revert();
    };
  });
</script>

<div class="relative w-full bg-black">
  <!-- Fullscreen Hero Section -->
  <section
    id="introPage"
    class="relative h-screen w-full bg-black overflow-hidden flex flex-col justify-between"
  >
    <!-- Dynamic Interactive Hands Canvas Background -->
    <div class="canvas-wrapper absolute inset-0 w-full h-full z-0 opacity-0">
      <InteractiveHands />
    </div>

    <!-- Minimal Overlay Header (Clickable columns) -->
    <div class="absolute top-0 left-0 right-0 px-8 md:px-16 pt-10 flex justify-between items-start z-20 w-full select-none">
      <!-- Left Column: Contact & Copyright -->
      <div class="minimal-header-col opacity-0 flex flex-col space-y-1 text-left">
        <a
          href="mailto:riteek7.12@gmail.com"
          class="text-[9px] md:text-[10px] font-bold tracking-widest text-[#8f92b2] hover:text-white transition-colors duration-200 uppercase"
        >
          riteek7.12@gmail.com
        </a>
        <span class="text-[9px] md:text-[10px] font-bold tracking-widest text-[#444558] uppercase">
          © 2026
        </span>
      </div>

      <!-- Middle Column: Socials -->
      <div class="minimal-header-col opacity-0 flex flex-col space-y-1 text-left md:text-center">
        <a
          href="https://github.com/Riteek712"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[9px] md:text-[10px] font-bold tracking-widest text-[#8f92b2] hover:text-white transition-colors duration-200 uppercase"
        >
          GITHUB
        </a>
        <a
          href="https://www.linkedin.com/in/riteek-rakesh-459299208"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[9px] md:text-[10px] font-bold tracking-widest text-[#8f92b2] hover:text-white transition-colors duration-200 uppercase"
        >
          LINKEDIN
        </a>
        <a
          href="https://x.com/RiteekRakesh"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[9px] md:text-[10px] font-bold tracking-widest text-[#8f92b2] hover:text-white transition-colors duration-200 uppercase"
        >
          TWITTER
        </a>
      </div>

      <!-- Right Column: Navigation Tabs -->
      <div class="minimal-header-col opacity-0 flex flex-col space-y-1 text-right">
        <a
          href="/work"
          class="text-[9px] md:text-[10px] font-bold tracking-widest text-[#8f92b2] hover:text-white transition-colors duration-200 uppercase"
        >
          WORK
        </a>
        <a
          href="/tech"
          class="text-[9px] md:text-[10px] font-bold tracking-widest text-[#8f92b2] hover:text-white transition-colors duration-200 uppercase"
        >
          TECH
        </a>
        <a
          href="/experience"
          class="text-[9px] md:text-[10px] font-bold tracking-widest text-[#8f92b2] hover:text-white transition-colors duration-200 uppercase"
        >
          EXPERIENCE
        </a>
        <a
          href="/contact"
          class="text-[9px] md:text-[10px] font-bold tracking-widest text-[#8f92b2] hover:text-white transition-colors duration-200 uppercase"
        >
          CONTACT
        </a>
      </div>
    </div>

    <!-- Huge Typography Aligned at the Bottom -->
    <div class="absolute bottom-12 left-0 right-0 px-8 md:px-16 flex flex-col md:flex-row justify-between items-start md:items-baseline pointer-events-none z-10 select-none w-full">
      <h1 class="hero-name-left opacity-0 text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[8.5vw] font-extrabold tracking-tight text-white font-sans leading-none">
        Riteek
      </h1>
      <h1
        class="hero-name-right opacity-0 text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[8.5vw] font-medium tracking-tight text-white leading-none md:text-right mt-2 md:mt-0"
        style="font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic;"
      >
        Rakesh<span class="text-[#ff2a2a] font-sans font-bold">.</span>
      </h1>
    </div>

    <!-- Subtle Scroll Down Indicator -->
    <div class="scroll-hint-wrapper opacity-0 absolute bottom-4 left-0 right-0 w-full flex justify-center z-10 select-none">
      <div class="flex flex-col items-center gap-1">
        <span class="text-[7px] uppercase tracking-[0.25em] font-bold text-[#444558]">Scroll Down</span>
        <div class="w-[1px] h-4 bg-gradient-to-b from-[#444558] to-transparent"></div>
      </div>
    </div>
  </section>
</div>

<!-- Core Philosophy Columns -->
<section id="philosophy" class="py-24 px-6 max-w-7xl mx-auto w-full border-t border-violet-500/5">
  <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
    <!-- Card 1: Performance (Grid Span: 7) -->
    <div class="philosophy-card-left opacity-0 md:col-span-7 flex flex-col md:flex-row justify-between items-start md:items-center rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-8 gap-6 group hover:border-violet-500/25 transition-all duration-300">
      <div class="space-y-3 max-w-xl text-left">
        <span class="text-[9px] uppercase tracking-widest font-bold text-pink-400">
          CORE PHILOSOPHY : PERFORMANCE
        </span>
        <h3 class="text-xl sm:text-2xl font-bold text-white">Voice AI Pipelines & Search</h3>
        <p class="text-sm text-[#8f92b2] leading-relaxed">
          I specialize in building real-time telephony pipelines, full-text search index rankings using PostgreSQL TSVECTOR/TSQUERY, and low-latency embeddings processing.
        </p>
      </div>
      <div class="flex items-center justify-center w-16 h-16 rounded-xl bg-violet-500/10 text-violet-400 group-hover:scale-110 transition-transform duration-300">
        <i class="fa-solid fa-microchip text-2xl" />
      </div>
    </div>

    <!-- Card 2: Intelligence (Grid Span: 4) -->
    <div class="philosophy-card-right opacity-0 md:col-span-4 flex flex-col justify-between rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-8 gap-6 hover:border-violet-500/25 transition-all duration-300 text-left">
      <div class="space-y-3">
        <span class="text-[9px] uppercase tracking-widest font-bold text-pink-400">
          FOCUS : INTELLIGENCE
        </span>
        <h3 class="text-xl font-bold text-white">Agent Tool-Calling</h3>
        <p class="text-sm text-[#8f92b2] leading-relaxed">
          Contributed to tool-calling framework schemas enabling LLM agents to dynamically fetch databases and knowledge bases.
        </p>
      </div>
    </div>

    <!-- Circle Button (Grid Span: 1) -->
    <div class="philosophy-circle opacity-0 hidden md:flex md:col-span-1 items-center justify-center">
      <a
        href="/work"
        class="flex items-center justify-center w-12 h-12 rounded-full border border-violet-500/30 text-violet-400 hover:text-white hover:bg-violet-500/10 hover:border-violet-400 transition-all duration-300"
        aria-label="Explore Projects"
      >
        <i class="fa-solid fa-arrow-right text-sm" />
      </a>
    </div>
  </div>

  <!-- Showcase Box Card (SupportIQ) -->
  <div class="philosophy-showcase opacity-0 mt-8 relative rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 overflow-hidden group hover:border-violet-500/25 transition-all duration-300">
    <div class="absolute inset-0 z-0 opacity-40 mix-blend-color-dodge group-hover:opacity-60 transition-opacity duration-300">
      <img
        src="/assets/generated/devops_ecosystem.png"
        alt="DevOps Grid"
        class="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-500"
      />
    </div>
    <div class="relative z-10 p-8 sm:p-12 md:p-24 flex flex-col justify-end min-h-[320px] bg-gradient-to-t from-black/80 via-black/40 to-transparent text-left">
      <div class="space-y-2">
        <h4 class="text-2xl sm:text-3xl font-extrabold text-white">SupportIQ</h4>
        <p class="text-xs uppercase tracking-widest font-bold text-pink-400">AI CUSTOMER SUPPORT COPILOT</p>
      </div>
    </div>
  </div>
</section>

