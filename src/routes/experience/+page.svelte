<script lang="ts">
  import { onMount } from "svelte";

  const timeline = [
    {
      years: "05/2025 — PRESENT",
      role: "Full Stack Developer",
      company: "Generative Studio",
      bullets: [
        "Architected and optimized real-time Voice AI pipelines (STT → LLM → TTS) across telephony and WebRTC environments, reducing call cold-start latency by 95% using pipeline prewarming strategies.",
        "Led product flows and UI iterations by defining product requirements, scoping features, and aligning implementation timelines.",
        "Implemented English and French full-text search systems for chat transcripts using PostgreSQL TSVECTOR/TSQUERY ranking.",
        "Built a customer support chat widget injection system, enabling external sites to embed customizable AI-powered support widgets.",
        "Contributed to a LLM tool-calling framework letting AI agents dynamically trigger database search API calls using OpenAI function schemas.",
        "Developed custom components with SvelteKit and TypeScript, delivering highly responsive, performance-driven interfaces."
      ],
      tags: ["VOICE AI", "LLM AGENTS", "SVELTEKIT", "POSTGRESQL", "TELEPHONY"]
    },
    {
      years: "OCT 2023 — APR 2025",
      role: "Software Developer",
      company: "Timechain Labs",
      bullets: [
        "Led and contributed to developing backend REST APIs and UI workflows across multiple client projects using Go, TypeScript, and AWS.",
        "Assumed product management duties bridging technical and business requirements, raising team delivery efficiency by 30%.",
        "Integrated CRM systems and payment gateways for real-time transaction tracking utilized by 15+ finance and support staff.",
        "Built a modular token wrapper for STAS-20 tokens, featuring transaction event logging for 100% traceability.",
        "Architected high-performance APIs for backend infrastructure, optimizing query retrieval processes to achieve a 60% reduction in query latency.",
        "Streamlined deployments using Docker containers on AWS EC2 and configured automated GitHub Actions CI/CD pipelines.",
        "Constructed and updated 50+ backend API endpoints covering transactional queries, offset pagination, and JWT authentication."
      ],
      tags: ["GO / GOLANG", "TYPESCRIPT", "AWS", "DOCKER", "REST APIS", "CI / CD"]
    },
    {
      years: "MAY 2023 — OCT 2023",
      role: "Project Lead (Ultraforms) — Timechain Summer of Code",
      company: "Timechain Labs",
      bullets: [
        "Led a team of 6 engineers to build 'Ultraforms' and authored the project's technical architecture white paper.",
        "Designed UI wireframes and authored backend REST APIs using Node.js, Nest.js, and MongoDB, fully documenting them via Swagger.",
        "Recognized as a top contributor in the open-source program, earning an invitation to collaborate with the core engineering team."
      ],
      tags: ["NESTJS", "MONGODB", "SWAGGER", "LEADERSHIP", "OPEN SOURCE"]
    }
  ];

  const education = {
    degree: "B.Tech, Computer Science & Business Systems",
    institution: "Heritage Institute of Technology, West Bengal"
  };

  let ctx: any;

  onMount(() => {
    let isMounted = true;

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      if (!isMounted) return;

      ctx = gsap.context(() => {
        const items = document.querySelectorAll(".timeline-item");
        items.forEach((item) => {
          const dot = item.querySelector(".timeline-dot");
          const content = item.querySelector(".timeline-content");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          });

          tl.fromTo(dot, 
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
          )
          .fromTo(content,
            { opacity: 0, x: 20 },
            { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
            "-=0.2"
          );
        });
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

<div class="pt-24 pb-12 max-w-7xl mx-auto w-full px-6 md:px-12">
  <section id="experience" class="py-12 w-full">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <!-- Left Column -->
      <div class="lg:col-span-4 space-y-6 text-left lg:sticky lg:top-28 animate-fade-in">
        <div class="space-y-4">
          <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Professional <br />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Timeline</span>
          </h2>
          <p class="text-sm sm:text-base text-[#8f92b2] leading-relaxed">
            A curated history of technical leadership, architectural decision-making, and high-impact engineering across the stack.
          </p>
        </div>

        <!-- Education Card -->
        <div class="p-6 rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 text-left space-y-3">
          <span class="text-[9px] uppercase tracking-widest font-extrabold text-pink-400">EDUCATION</span>
          <h3 class="text-sm font-bold text-white leading-snug">{education.degree}</h3>
          <p class="text-xs text-[#8f92b2]">{education.institution}</p>
        </div>
      </div>

      <!-- Right Column: Timeline Path -->
      <div class="lg:col-span-8 relative pl-8 border-l border-violet-500/10 space-y-12">
        {#each timeline as item}
          <div class="timeline-item relative text-left space-y-4">
            <!-- Timeline Node dot -->
            <span class="timeline-dot scale-0 opacity-0 absolute -left-[37px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-slate-950 bg-violet-400 shadow-md shadow-violet-400/50"></span>

            <!-- Timeline Content Wrap -->
            <div class="timeline-content opacity-0 space-y-4">
              <!-- Timeline header -->
              <div class="space-y-1">
                <span class="text-[10px] tracking-widest font-extrabold text-pink-400 uppercase">{item.years}</span>
                <h3 class="text-xl font-bold text-white leading-snug">{item.role}</h3>
                <div class="text-sm font-semibold text-violet-300">{item.company}</div>
              </div>

              <!-- Bullet points -->
              <ul class="space-y-2.5 text-sm text-[#8f92b2] leading-relaxed max-w-2xl list-disc pl-4">
                {#each item.bullets as bullet}
                  <li>{bullet}</li>
                {/each}
              </ul>

              <!-- Timeline tags -->
              <div class="flex flex-wrap gap-2 pt-2">
                {#each item.tags as tag}
                  <span class="text-[8px] font-extrabold tracking-widest text-[#8f92b2] bg-slate-900/40 border border-violet-500/5 px-2 py-0.5 rounded uppercase">{tag}</span>
                {/each}
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>
</div>
