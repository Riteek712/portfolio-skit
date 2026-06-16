<script lang="ts">
  import { onMount, tick } from "svelte";

  const projects = [
    {
      id: "support-iq",
      title: "SupportIQ — AI Customer Support Copilot",
      description:
        "A full-stack RAG-based AI support assistant enabling companies to query internal documentation using semantic search and grounded LLM responses. Implemented document chunking, OpenAI embeddings, and pgvector cosine similarity search.",
      tags: ["FASTAPI", "NEXT.JS", "PGVECTOR", "REDIS"],
      image: "/assets/generated/event_management_laptop.png",
      hrefCaseStudy:
        "https://github.com/Riteek712/SupportIQ/blob/main/README.md",
      hrefGithub: "https://github.com/Riteek712/SupportIQ",
    },
    {
      id: "ai-ads",
      title: "AI-Powered Ads Campaign Manager",
      description:
        "A backend platform managing Google Ads campaigns, campaign analytics, and AI-assisted ad copy generation using LLM APIs. Built secure OAuth 2.0 authentication and modular REST APIs.",
      tags: ["NESTJS", "PRISMA", "GOOGLE ADS API", "OPENAI"],
      image: "/assets/generated/taskflow_constellation.png",
      href: "https://github.com/Riteek712/AI-Ads-Campaign-Manager-backend",
    },
    {
      id: "event-management",
      title: "Event Management System",
      description:
        "A queue-based ticket distribution system built with Go and Fiber, optimizing performance and reducing ticket allocation latency by 30% through RabbitMQ task queues.",
      tags: ["GO", "FIBER", "RABBITMQ", "REDIS"],
      image: "/assets/generated/drugx_abstract.png",
      href: "https://github.com/Riteek712/ticket-booking-system",
    },
    {
      id: "drug-x",
      title: "DrugX — Drug Discovery Platform",
      description:
        "A generative AI-powered drug discovery platform enabling protein structure prediction, collaborative research, and secure authentication using Resend.",
      tags: ["NEXT.JS", "NVIDIA AI", "MONGODB", "TYPESCRIPT"],
      hrefDocs: "https://github.com/Riteek712/drugX",
    },
  ];

  const nexusTechs = [
    { name: "Next.js", color: "bg-emerald-500" },
    { name: "NVIDIA AI", color: "bg-blue-500" },
    { name: "MongoDB", color: "bg-amber-500" },
  ];

  let sectionEl: HTMLElement;
  let rowEl: HTMLElement;

  let interactionCleanups: (() => void)[] = [];

  onMount(() => {
    let ctx: any;
    let isMounted = true;

    // Redirect horizontal trackpad swipes to vertical scroll
    const handleWheelRedirect = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        window.scrollBy(0, e.deltaX * 0.85);
      }
    };

    window.addEventListener("wheel", handleWheelRedirect, { passive: true });

    const initGSAP = async () => {
      // Delay to ensure SvelteKit page layout fade transitions are fully complete
      await new Promise((resolve) => setTimeout(resolve, 450));
      await tick();

      if (!isMounted) return;

      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      if (!isMounted) return;

      // Create a GSAP Context to handle selector scoping and cleanups
      ctx = gsap.context(() => {
        if (!rowEl || !sectionEl || !isMounted) {
          console.warn(
            "GSAP Pinning aborted: rowEl or sectionEl not found or unmounted.",
          );
          return;
        }

        // Only run horizontal pinning on desktop screens (>= 768px)
        if (window.innerWidth >= 768) {
          const slides = Array.from(
            sectionEl.querySelectorAll(".project-slide"),
          );
          console.log("Setting up horizontal slides. Count:", slides.length);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionEl,
              pin: true,
              scrub: 0.5,
              snap: {
                snapTo: 1 / (slides.length - 1),
                duration: { min: 0.15, max: 0.35 },
                delay: 0.05,
              },
              start: "top top",
              end: () => `+=${window.innerWidth * (slides.length - 1)}`,
              invalidateOnRefresh: true,
            },
          });

          // Translate the row container over virtual timeline duration of 5
          tl.to(
            rowEl,
            {
              xPercent: (-100 * (slides.length - 1)) / slides.length,
              ease: "none",
              duration: 5,
            },
            0,
          );

          // Card 1 (SupportIQ)
          // Enters from right to center (timeline progress 0 -> 1)
          tl.fromTo(
            ".project-image-1",
            {
              rotation: 8,
              rotationY: 40,
              rotationX: 12,
              scale: 0.76,
              opacity: 0,
              y: 80,
              z: -200,
              transformPerspective: 1200,
            },
            {
              rotation: 0,
              rotationY: 0,
              rotationX: 0,
              scale: 1,
              opacity: 1,
              y: 0,
              z: 0,
              ease: "power1.out",
              duration: 1.0,
              immediateRender: false,
            },
            0.0,
          );
          // Exits from center to left (timeline progress 1 -> 2)
          tl.to(
            ".project-image-1",
            {
              rotation: -8,
              rotationY: -40,
              rotationX: -12,
              scale: 0.76,
              opacity: 0,
              y: -80,
              z: -200,
              ease: "power1.in",
              duration: 1.0,
            },
            1.0,
          );

          // Card 2 (AI Ads Manager)
          // Enters from right to center (timeline progress 1 -> 2)
          tl.fromTo(
            ".project-image-2",
            {
              rotation: 8,
              rotationY: 40,
              rotationX: 12,
              scale: 0.76,
              opacity: 0,
              y: 80,
              z: -200,
              transformPerspective: 1200,
            },
            {
              rotation: 0,
              rotationY: 0,
              rotationX: 0,
              scale: 1,
              opacity: 1,
              y: 0,
              z: 0,
              ease: "power1.out",
              duration: 1.0,
              immediateRender: false,
            },
            1.0,
          );
          // Exits from center to left (timeline progress 2 -> 3)
          tl.to(
            ".project-image-2",
            {
              rotation: -8,
              rotationY: -40,
              rotationX: -12,
              scale: 0.76,
              opacity: 0,
              y: -80,
              z: -200,
              ease: "power1.in",
              duration: 1.0,
            },
            2.0,
          );

          // Card 3 (Event Management)
          // Enters from right to center (timeline progress 2 -> 3)
          tl.fromTo(
            ".project-image-3",
            {
              rotation: 8,
              rotationY: 40,
              rotationX: 12,
              scale: 0.76,
              opacity: 0,
              y: 80,
              z: -200,
              transformPerspective: 1200,
            },
            {
              rotation: 0,
              rotationY: 0,
              rotationX: 0,
              scale: 1,
              opacity: 1,
              y: 0,
              z: 0,
              ease: "power1.out",
              duration: 1.0,
              immediateRender: false,
            },
            2.0,
          );
          // Exits from center to left (timeline progress 3 -> 4)
          tl.to(
            ".project-image-3",
            {
              rotation: -8,
              rotationY: -40,
              rotationX: -12,
              scale: 0.76,
              opacity: 0,
              y: -80,
              z: -200,
              ease: "power1.in",
              duration: 1.0,
            },
            3.0,
          );

          // Card 4 (DrugX Research Dashboard Card)
          // Enters from right to center (timeline progress 3 -> 4)
          tl.fromTo(
            ".project-image-4",
            {
              rotation: 8,
              rotationY: 40,
              rotationX: 12,
              scale: 0.76,
              opacity: 0,
              y: 80,
              z: -200,
              transformPerspective: 1200,
            },
            {
              rotation: 0,
              rotationY: 0,
              rotationX: 0,
              scale: 1,
              opacity: 1,
              y: 0,
              z: 0,
              ease: "power1.out",
              duration: 1.0,
              immediateRender: false,
            },
            3.0,
          );
          // Exits from center to left (timeline progress 4 -> 5)
          tl.to(
            ".project-image-4",
            {
              rotation: -8,
              rotationY: -40,
              rotationX: -12,
              scale: 0.76,
              opacity: 0,
              y: -80,
              z: -200,
              ease: "power1.in",
              duration: 1.0,
            },
            4.0,
          );
        }
      }, sectionEl);

      if (!isMounted) {
        if (ctx) ctx.revert();
        return;
      }

      // Force recalculation of scroll heights
      ScrollTrigger.refresh();

      // Trigger one-time refreshes on first user interaction to guarantee scroll unlocking
      const triggerRefresh = () => {
        console.log("User interaction detected. Refreshing ScrollTrigger.");
        ScrollTrigger.refresh();
        removeListeners();
      };

      const removeListeners = () => {
        window.removeEventListener("wheel", triggerRefresh);
        window.removeEventListener("scroll", triggerRefresh);
        window.removeEventListener("touchstart", triggerRefresh);
      };

      window.addEventListener("wheel", triggerRefresh, { passive: true });
      window.addEventListener("scroll", triggerRefresh, { passive: true });
      window.addEventListener("touchstart", triggerRefresh, { passive: true });

      interactionCleanups.push(removeListeners);
    };

    initGSAP();

    return () => {
      isMounted = false;
      window.removeEventListener("wheel", handleWheelRedirect);
      if (ctx) ctx.revert();
      interactionCleanups.forEach((cleanup) => cleanup());
    };
  });
</script>

<div class="w-full relative block">
  <div bind:this={sectionEl} class="projects-scroll-section w-full relative">
    <div bind:this={rowEl} class="horizontal-cards-row">
      <!-- Slide 0: Title Slide -->
      <div class="project-slide">
        <div
          class="max-w-7xl mx-auto w-full px-8 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
        >
          <div class="md:col-span-8 space-y-6 text-left">
            <h2
              class="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight font-sans leading-tight"
            >
              Featured<br />
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-violet-300"
                >Projects</span
              >
            </h2>
            <p
              class="text-base sm:text-lg text-[#8f92b2] leading-relaxed max-w-xl"
            >
              A curated selection of high-performance engineering solutions,
              ranging from decentralized logistics to pharmaceutical data
              visualization.
            </p>
            <div
              class="pt-4 flex items-center gap-3 text-[#ff2a2a] text-xs font-bold tracking-widest uppercase"
            >
              <span>Scroll to explore</span>
              <div class="w-12 h-[1px] bg-[#ff2a2a] animate-pulse"></div>
            </div>
          </div>
          <div class="hidden md:block md:col-span-4 text-right">
            <div
              class="text-[9px] uppercase tracking-[0.3em] font-bold text-[#444558]"
            >
              PROJECT FORGE
            </div>
          </div>
        </div>
      </div>

      <!-- Slide 1: SupportIQ -->
      <div class="project-slide">
        <div
          class="max-w-7xl mx-auto w-full px-8 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
        >
          <!-- Left content -->
          <div class="md:col-span-6 space-y-6 text-left">
            <div class="flex flex-wrap gap-2">
              {#each projects[0].tags as tag}
                <span
                  class="text-[9px] font-extrabold uppercase tracking-widest text-violet-400 bg-violet-500/5 border border-violet-500/10 px-2.5 py-1 rounded-md"
                  >{tag}</span
                >
              {/each}
            </div>
            <div class="space-y-3">
              <h3
                class="text-3xl md:text-4xl font-extrabold text-white leading-tight font-sans"
              >
                {projects[0].title}
              </h3>
              <p
                class="text-sm md:text-base text-[#8f92b2] leading-relaxed font-normal"
              >
                {projects[0].description}
              </p>
            </div>
            <div class="flex items-center gap-6 pt-4">
              <a
                href={projects[0].hrefCaseStudy}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-white hover:text-violet-300 transition-colors uppercase border-b border-white hover:border-violet-300 pb-1"
              >
                View Case Study <i
                  class="fa-solid fa-arrow-right text-[10px]"
                />
              </a>
              <a
                href={projects[0].hrefGithub}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#8f92b2] hover:text-white transition-colors uppercase border-b border-[#8f92b2]/20 hover:border-white pb-1"
              >
                GitHub <i class="fa-solid fa-code text-[10px]" />
              </a>
            </div>
          </div>
          <!-- Right mockup -->
          <div class="md:col-span-6 project-image-1">
            <div
              class="rounded-2xl overflow-hidden border border-violet-500/10 bg-[#0c0d21]/30 p-2 shadow-2xl"
            >
              <img
                src={projects[0].image}
                alt={projects[0].title}
                class="w-full aspect-[16/10] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Slide 2: AI Ads Manager -->
      <div class="project-slide">
        <div
          class="max-w-7xl mx-auto w-full px-8 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
        >
          <!-- Left content -->
          <div class="md:col-span-6 space-y-6 text-left">
            <div class="flex flex-wrap gap-2">
              {#each projects[1].tags as tag}
                <span
                  class="text-[9px] font-extrabold uppercase tracking-widest text-violet-400 bg-violet-500/5 border border-violet-500/10 px-2.5 py-1 rounded-md"
                  >{tag}</span
                >
              {/each}
            </div>
            <div class="space-y-3">
              <h3
                class="text-3xl md:text-4xl font-extrabold text-white leading-tight font-sans"
              >
                {projects[1].title}
              </h3>
              <p
                class="text-sm md:text-base text-[#8f92b2] leading-relaxed font-normal"
              >
                {projects[1].description}
              </p>
            </div>
            <div class="flex items-center gap-6 pt-4">
              <a
                href={projects[1].href}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-white hover:text-violet-300 transition-colors uppercase border-b border-white hover:border-violet-300 pb-1"
              >
                Repository <i class="fa-solid fa-link text-[10px]" />
              </a>
            </div>
          </div>
          <!-- Right mockup -->
          <div class="md:col-span-6 project-image-2">
            <div
              class="rounded-2xl overflow-hidden border border-violet-500/10 bg-[#0c0d21]/30 p-2 shadow-2xl"
            >
              <img
                src={projects[1].image}
                alt={projects[1].title}
                class="w-full aspect-[16/10] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Slide 3: Event Management -->
      <div class="project-slide">
        <div
          class="max-w-7xl mx-auto w-full px-8 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
        >
          <!-- Left content -->
          <div class="md:col-span-6 space-y-6 text-left">
            <div class="flex flex-wrap gap-2">
              {#each projects[2].tags as tag}
                <span
                  class="text-[9px] font-extrabold uppercase tracking-widest text-violet-400 bg-violet-500/5 border border-violet-500/10 px-2.5 py-1 rounded-md"
                  >{tag}</span
                >
              {/each}
            </div>
            <div class="space-y-3">
              <h3
                class="text-3xl md:text-4xl font-extrabold text-white leading-tight font-sans"
              >
                {projects[2].title}
              </h3>
              <p
                class="text-sm md:text-base text-[#8f92b2] leading-relaxed font-normal"
              >
                {projects[2].description}
              </p>
            </div>
            <div class="flex items-center gap-6 pt-4">
              <a
                href={projects[2].href}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-white hover:text-violet-300 transition-colors uppercase border-b border-white hover:border-violet-300 pb-1"
              >
                Explore Repository <i
                  class="fa-solid fa-arrow-up-right-from-square text-[10px]"
                />
              </a>
            </div>
          </div>
          <!-- Right mockup -->
          <div class="md:col-span-6 project-image-3">
            <div
              class="rounded-2xl overflow-hidden border border-violet-500/10 bg-[#0c0d21]/30 p-2 shadow-2xl"
            >
              <img
                src={projects[2].image}
                alt={projects[2].title}
                class="w-full aspect-[16/10] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Slide 4: DrugX -->
      <div class="project-slide">
        <div
          class="max-w-7xl mx-auto w-full px-8 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
        >
          <!-- Left content -->
          <div class="md:col-span-6 space-y-6 text-left">
            <div
              class="flex items-center gap-4 border-b border-violet-500/5 pb-4"
            >
              <div
                class="flex items-center justify-center w-12 h-12 rounded-xl bg-violet-500/5 border border-violet-500/15"
              >
                <img
                  src="/assets/generated/nexus_core_logo.png"
                  alt="DrugX Logo"
                  class="w-8 h-8 rounded-lg object-cover"
                />
              </div>
              <div class="text-left space-y-0.5">
                <div
                  class="text-[8px] uppercase tracking-widest font-extrabold text-[#8f92b2]"
                >
                  {projects[3].tags[0]}
                </div>
                <div
                  class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-extrabold uppercase tracking-wider"
                >
                  <span class="w-1 h-1 rounded-full bg-emerald-400"></span>
                  {projects[3].tags[1] || "LIVE"}
                </div>
              </div>
            </div>
            <div class="space-y-3">
              <h3
                class="text-3xl md:text-4xl font-extrabold text-white leading-tight font-sans"
              >
                {projects[3].title}
              </h3>
              <p
                class="text-sm md:text-base text-[#8f92b2] leading-relaxed font-normal"
              >
                {projects[3].description}
              </p>
            </div>
            <div class="space-y-4 pt-4 border-t border-violet-500/5">
              <div
                class="flex flex-wrap items-center gap-4 text-xs font-semibold text-white"
              >
                {#each nexusTechs as tech}
                  <div class="flex items-center gap-1.5">
                    <span class={`w-1.5 h-1.5 rounded-full ${tech.color}`}
                    ></span>
                    {tech.name}
                  </div>
                {/each}
              </div>
              <a
                href={projects[3].hrefDocs}
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-center w-full py-3 rounded-xl border border-violet-500/15 hover:border-violet-500/35 bg-slate-900/40 hover:bg-slate-900/80 text-xs font-bold tracking-wider text-white hover:shadow-lg transition-all duration-200 uppercase"
              >
                View Technical Documentation
              </a>
            </div>
          </div>
          <!-- Right mockup -->
          <div
            class="md:col-span-6 flex items-center justify-center project-image-4"
          >
            <div
              class="rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-8 text-center max-w-sm space-y-4"
            >
              <i
                class="fa-solid fa-flask text-5xl text-violet-400 animate-pulse"
              />
              <h4 class="text-lg font-bold text-white">
                Interactive Research Dashboard
              </h4>
              <p class="text-xs text-[#8f92b2]">
                Real-time protein prediction interfaces powered by modern
                client-side architectures.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Slide 5: CTA Slide -->
      <div class="project-slide">
        <div
          class="max-w-4xl mx-auto w-full px-8 md:px-16 text-center space-y-8"
        >
          <div
            class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400"
          >
            <i class="fa-solid fa-comments text-2xl" />
          </div>
          <div class="space-y-4">
            <h3
              class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-sans"
            >
              Have a specific vision?
            </h3>
            <p
              class="text-base sm:text-lg text-[#8f92b2] leading-relaxed max-w-xl mx-auto font-normal"
            >
              I specialize in building real-time Voice AI, LLM-powered
              orchestration pipelines, and scalable APIs. Let's make it real.
            </p>
          </div>
          <div class="pt-4">
            <a
              href="/contact"
              class="inline-flex items-center justify-center rounded-xl bg-violet-500 hover:bg-violet-400 px-8 py-4 text-xs font-bold tracking-widest text-white shadow-lg active:scale-95 transition-all duration-200 uppercase"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  /* Desktop horizontal pinning styling */
  @media (min-width: 768px) {
    .projects-scroll-section {
      width: 100%;
      height: 100vh;
      overflow: hidden;
      background-color: black;
      position: relative;
    }
    .horizontal-cards-row {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      height: 100vh;
      width: 600vw; /* 6 slides of 100vw */
    }
    .project-slide {
      width: 100vw;
      height: 100vh;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      background-color: black;
    }
  }

  /* Mobile standard vertical scrolling styling */
  @media (max-width: 767px) {
    .projects-scroll-section {
      width: 100%;
      background-color: black;
      padding-top: 5rem;
      padding-bottom: 5rem;
    }
    .horizontal-cards-row {
      display: flex;
      flex-direction: column;
      gap: 3.5rem;
      padding-left: 1.5rem;
      padding-right: 1.5rem;
      max-width: 42rem;
      margin: 0 auto;
    }
    .project-slide {
      width: 100%;
      background-color: rgba(12, 13, 33, 0.3);
      border: 1px solid rgba(184, 130, 255, 0.1);
      border-radius: 1.25rem;
      padding: 2.5rem 1.5rem;
      box-sizing: border-box;
    }
  }
</style>
