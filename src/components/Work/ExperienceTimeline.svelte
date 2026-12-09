<script lang="ts">
  import { onMount } from "svelte";
  import { timeline, education, getCaseStudyBySlug } from "$lib/data/work";

  let ctx: any;
  let timelineEl: HTMLElement;

  onMount(() => {
    let isMounted = true;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      if (!isMounted || !timelineEl) return;

      ctx = gsap.context(() => {
        const items = timelineEl.querySelectorAll(".timeline-item");
        items.forEach((item) => {
          const dot = item.querySelector(".timeline-dot");
          const content = item.querySelector(".timeline-content");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              toggleActions: "play none none none"
            }
          });

          if (dot) {
            tl.fromTo(
              dot,
              { scale: 0, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
            );
          }

          if (content) {
            tl.fromTo(
              content,
              { opacity: 0, x: 18 },
              { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" },
              "-=0.2"
            );
          }
        });
      }, timelineEl);

      ScrollTrigger.refresh();
    };

    init();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  });
</script>

<section
  id="timeline"
  bind:this={timelineEl}
  aria-labelledby="timeline-heading"
  class="pt-20 border-t border-violet-500/10 w-full scroll-mt-24"
>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
    <!-- Left Column -->
    <div class="lg:col-span-4 space-y-6 text-left lg:sticky lg:top-28">
      <div class="space-y-4">
        <div
          class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/15 bg-pink-500/5"
        >
          <span class="text-[10px] uppercase tracking-widest font-bold text-pink-300">
            CAREER TIMELINE
          </span>
        </div>
        <h2
          id="timeline-heading"
          class="text-3xl sm:text-4xl font-extrabold text-white leading-tight"
        >
          Where I've <br />
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400"
            >Worked</span
          >
        </h2>
        <p class="text-sm sm:text-base text-[#8f92b2] leading-relaxed">
          A chronological view of engineering roles, product leadership, and systems I've helped ship.
        </p>
      </div>

      <!-- Education Card -->
      <div
        class="p-6 rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 text-left space-y-2.5"
      >
        <span class="text-[9px] uppercase tracking-widest font-extrabold text-pink-400">
          EDUCATION
        </span>
        <h3 class="text-sm font-bold text-white leading-snug">
          {education.degree}
        </h3>
        <p class="text-xs text-[#8f92b2]">{education.institution}</p>
      </div>
    </div>

    <!-- Right Column: Timeline Path -->
    <div class="lg:col-span-8 relative pl-8 border-l border-violet-500/15 space-y-12">
      {#each timeline as item (item.id)}
        <article class="timeline-item relative text-left space-y-4">
          <!-- Timeline Node dot -->
          <span
            class="timeline-dot absolute -left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-4 border-[#070814] bg-violet-400 shadow-md shadow-violet-400/50"
            aria-hidden="true"
          ></span>

          <!-- Timeline Content Wrap -->
          <div class="timeline-content space-y-4">
            <div class="space-y-1">
              <span class="text-[10px] tracking-widest font-extrabold text-pink-400 uppercase">
                {item.years}
              </span>
              <h3 class="text-xl font-bold text-white leading-snug">{item.role}</h3>
              <div class="text-sm font-semibold text-violet-300">{item.company}</div>
            </div>

            <ul class="space-y-2.5 text-sm text-[#8f92b2] leading-relaxed max-w-2xl list-disc pl-4">
              {#each item.bullets as bullet}
                <li>{bullet}</li>
              {/each}
            </ul>

            <!-- Linked Case Studies & Tags -->
            <div class="flex flex-wrap items-center gap-2 pt-2">
              {#each item.caseStudySlugs as slug}
                {@const linkedStudy = getCaseStudyBySlug(slug)}
                {#if linkedStudy}
                  <a
                    href={`/work/${linkedStudy.slug}`}
                    class="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-white bg-violet-500/15 hover:bg-violet-500/30 border border-violet-400/30 px-2.5 py-1 rounded-md transition-colors"
                  >
                    <span>Case Study: {linkedStudy.shortTitle}</span>
                    <i class="fa-solid fa-arrow-right text-[9px]" aria-hidden="true"></i>
                  </a>
                {/if}
              {/each}

              {#each item.tags as tag}
                <span
                  class="text-[9px] font-extrabold tracking-widest text-[#8f92b2] bg-slate-900/40 border border-violet-500/10 px-2 py-0.5 rounded uppercase"
                >
                  {tag}
                </span>
              {/each}
            </div>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>
