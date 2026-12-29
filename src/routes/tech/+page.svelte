<script lang="ts">
  import { onMount } from "svelte";
  import { SITE_URL } from "$lib/seo";

  const pageTitle = "Tech Stack & AI Engineering Arsenal | Riteek Rakesh";
  const pageDescription =
    "Technologies, frameworks, and AI systems used by Riteek Rakesh: Python, Go, TypeScript, FastAPI, PostgreSQL, Redis, Docker, AWS, Voice AI pipelines, and AI agents.";

  const backendTech = [
    { name: "Python", status: "LANG / RUNTIME", icon: "fa-brands fa-python" },
    { name: "Node.js", status: "RUNTIME", icon: "fa-brands fa-node-js" },
    { name: "PostgreSQL", status: "RELATIONAL", icon: "fa-solid fa-database" },
    { name: "Go / Golang", status: "LANG / RUNTIME", icon: "fa-solid fa-code" },
    { name: "Redis", status: "CACHING", icon: "fa-solid fa-server" },
    { name: "Nest.js", status: "FRAMEWORK", icon: "fa-solid fa-cubes" }
  ];

  const aiTech = [
    { name: "Voice AI Pipelines", status: "REAL-TIME", icon: "fa-solid fa-microphone-lines" },
    { name: "AI Agents", status: "INTELLIGENT", icon: "fa-solid fa-robot" },
    { name: "RAG & LLM Integration", status: "SEMANTIC", icon: "fa-solid fa-brain" },
    { name: "FastAPI", status: "API GATEWAY", icon: "fa-solid fa-bolt" }
  ];

  const devopsTags = ["Docker", "AWS", "Celery", "Git & GitHub", "Bash", "Linux", "gRPC", "Websockets", "SSE"];

  const frontendProgress = [
    { name: "React / Next.js", value: 95 },
    { name: "SvelteKit", value: 90 },
    { name: "TypeScript", value: 90 }
  ];

  const frontendTools = [
    { name: "FIGMA", icon: "fa-solid fa-pen-nib" },
    { name: "FRAMER", icon: "fa-solid fa-wand-magic-sparkles" },
    { name: "STORYBOOK", icon: "fa-solid fa-book-open" }
  ];

  const marqueeTexts = [
    "POSTGRESQL", "DOCKER", "AWS", "FASTAPI", "REDIS", "CELERY",
    "POSTGRESQL", "DOCKER", "AWS", "FASTAPI", "REDIS", "CELERY"
  ];

  let ctx: any;

  onMount(() => {
    let isMounted = true;

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      if (!isMounted) return;

      ctx = gsap.context(() => {
        // Fade and slide-up the main grid elements in sequence
        gsap.fromTo(".tech-card-revealer", 
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".tech-cards-grid",
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      });

      if (!isMounted && ctx) {
        ctx.revert();
      }
    };

    init();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  });
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={pageDescription} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={`${SITE_URL}/tech`} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={pageDescription} />
  <meta name="twitter:url" content={`${SITE_URL}/tech`} />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={pageDescription} />
</svelte:head>

<div class="pt-24 pb-12 max-w-7xl mx-auto w-full px-6 md:px-12">
  <!-- The Tech Arsenal Section -->
  <section id="tech" class="w-full">
    <!-- Section Title -->
    <div class="space-y-4 max-w-2xl text-left mb-12 animate-fade-in">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/10 bg-violet-500/5">
        <span class="text-[9px] uppercase tracking-widest font-bold text-violet-300">
          ENGINEERING ECOSYSTEM
        </span>
      </div>
      <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
        The Tech <span class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Arsenal</span>
      </h1>
      <p class="text-sm sm:text-base text-[#8f92b2] leading-relaxed">
        A curated selection of languages, frameworks, and tools utilized to architect scalable systems and immersive digital experiences.
      </p>
    </div>

    <!-- Tech Grid Layout -->
    <div class="tech-cards-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
      <!-- Backend Engineering -->
      <div class="tech-card-revealer opacity-0 lg:col-span-7 flex flex-col justify-between rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-6 hover:border-violet-500/25 transition-all duration-300">
        <div class="space-y-6">
          <div class="flex items-center gap-3 border-b border-violet-500/5 pb-4">
            <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10 text-violet-400">
              <i class="fa-solid fa-server text-sm" />
            </div>
            <h3 class="text-lg font-bold text-white uppercase tracking-wider">Backend Engineering</h3>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {#each backendTech as tech}
              <div class="flex items-center justify-between p-4 rounded-xl border border-violet-500/5 bg-slate-900/20 hover:border-violet-500/15 transition-all duration-200">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 flex items-center justify-center rounded bg-slate-950 text-[#8f92b2]">
                    <i class={tech.icon} />
                  </div>
                  <span class="text-sm font-semibold text-white">{tech.name}</span>
                </div>
                <span class="text-[8px] font-extrabold tracking-widest text-[#8f92b2] uppercase">{tech.status}</span>
              </div>
            {/each}
          </div>
        </div>
      </div>

      <!-- AI & Integrations -->
      <div class="tech-card-revealer opacity-0 lg:col-span-5 flex flex-col justify-between rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-6 hover:border-violet-500/25 transition-all duration-300">
        <div class="space-y-6 h-full flex flex-col">
          <div class="flex items-center gap-3 border-b border-violet-500/5 pb-4">
            <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10 text-violet-400">
              <i class="fa-solid fa-brain text-sm" />
            </div>
            <h3 class="text-lg font-bold text-white uppercase tracking-wider">AI & Integrations</h3>
          </div>

          <div class="space-y-4">
            {#each aiTech as tech}
              <div class="flex items-center justify-between p-4 rounded-xl border border-violet-500/5 bg-slate-900/20">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 flex items-center justify-center rounded bg-slate-950 text-[#8f92b2]">
                    <i class={tech.icon} />
                  </div>
                  <span class="text-sm font-semibold text-white">{tech.name}</span>
                </div>
                <span class="text-[8px] font-extrabold tracking-widest text-pink-400 bg-pink-500/5 border border-pink-500/10 px-2 py-0.5 rounded uppercase">{tech.status}</span>
              </div>
            {/each}
          </div>

          <div class="mt-auto pt-6 border-t border-violet-500/5">
            <blockquote class="text-xs text-[#8f92b2] italic leading-relaxed text-left border-l-2 border-violet-500/25 pl-4">
              "Specializing in Voice AI telephony pipelines (STT → LLM → TTS) and pgvector semantic retrieval architectures."
            </blockquote>
          </div>
        </div>
      </div>

      <!-- DevOps & Infrastructure -->
      <div class="tech-card-revealer opacity-0 lg:col-span-4 flex flex-col justify-between rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-6 hover:border-violet-500/25 transition-all duration-300">
        <div class="space-y-6">
          <div class="flex items-center gap-3 border-b border-violet-500/5 pb-4">
            <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10 text-violet-400">
              <i class="fa-solid fa-cloud-arrow-up text-sm" />
            </div>
            <h3 class="text-lg font-bold text-white uppercase tracking-wider">DevOps & Tooling</h3>
          </div>

          <div class="flex flex-wrap gap-2">
            {#each devopsTags as tag}
              <span class="text-[10px] font-semibold text-[#8f92b2] bg-slate-900/50 border border-violet-500/5 px-2.5 py-1 rounded-md">{tag}</span>
            {/each}
          </div>

          <div class="rounded-xl overflow-hidden border border-violet-500/5 bg-black/40">
            <img src="/assets/generated/devops_ecosystem.png" alt="DevOps diagram" class="w-full aspect-[4/3] object-cover" />
          </div>
        </div>
      </div>

      <!-- Frontend & UX -->
      <div class="tech-card-revealer opacity-0 lg:col-span-8 flex flex-col justify-between rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-6 hover:border-violet-500/25 transition-all duration-300">
        <div class="space-y-6 h-full flex flex-col">
          <div class="flex items-center gap-3 border-b border-violet-500/5 pb-4">
            <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10 text-violet-400">
              <i class="fa-solid fa-laptop-code text-sm" />
            </div>
            <h3 class="text-lg font-bold text-white uppercase tracking-wider">Frontend & UX</h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full">
            <div class="md:col-span-7 space-y-6">
              {#each frontendProgress as item}
                <div class="space-y-2 text-left">
                  <div class="flex justify-between text-xs font-bold text-white">
                    <span>{item.name}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div class="w-full bg-slate-950 rounded-full h-2">
                    <div class="bg-gradient-to-r from-violet-500 to-pink-500 h-2 rounded-full" style="width: {item.value}%"></div>
                  </div>
                </div>
              {/each}
            </div>

            <div class="md:col-span-5 grid grid-cols-3 gap-3">
              {#each frontendTools as tool}
                <div class="flex flex-col items-center justify-center p-3 rounded-xl border border-violet-500/5 bg-slate-900/20 hover:border-violet-500/15 transition-all duration-200">
                  <div class="text-[#8f92b2] text-lg mb-2">
                    <i class={tool.icon} />
                  </div>
                  <span class="text-[8px] font-extrabold tracking-widest text-[#8f92b2] uppercase">{tool.name}</span>
                </div>
              {/each}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Marquee Scrolling Text Banner -->
  <section class="w-full overflow-hidden bg-slate-950/60 border-t border-b border-violet-500/5 py-6">
    <div class="relative w-full flex items-center">
      <div class="animate-marquee flex gap-16 text-center select-none text-2xl font-extrabold tracking-widest text-[#2c2d43]">
        {#each marqueeTexts as text}
          <span>{text}</span>
        {/each}
        {#each marqueeTexts as text}
          <span>{text}</span>
        {/each}
      </div>
    </div>
  </section>
</div>
