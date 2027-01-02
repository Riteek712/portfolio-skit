<script lang="ts">
  import { visibleCaseStudies, type CaseStudy } from "$lib/data/work";

  type FilterOption = "All" | CaseStudy["kind"];

  const filters: FilterOption[] = ["All", "Case Study", "Project"];
  let activeFilter: FilterOption = "All";

  $: filteredStudies =
    activeFilter === "All"
      ? visibleCaseStudies
      : visibleCaseStudies.filter((study) => study.kind === activeFilter);

  function getStatusClasses(status: CaseStudy["status"]): string {
    switch (status) {
      case "Production":
        return "text-emerald-300 bg-emerald-500/10 border-emerald-500/20";
      case "Prototype":
        return "text-amber-300 bg-amber-500/10 border-amber-500/20";
      default:
        return "text-pink-300 bg-pink-500/10 border-pink-500/20";
    }
  }
</script>

<section aria-labelledby="case-studies-heading" class="space-y-10">
  <!-- Section Header & Filter Controls -->
  <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
    <div class="space-y-3 max-w-2xl text-left">
      <div
        class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/15 bg-violet-500/5"
      >
        <span class="text-[10px] uppercase tracking-widest font-bold text-violet-300">
          CASE STUDIES &amp; BUILDS
        </span>
      </div>
      <h1
        id="case-studies-heading"
        class="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight"
      >
        Selected <span
          class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-violet-300"
          >Work</span
        >
      </h1>
      <p class="text-sm sm:text-base text-[#8f92b2] leading-relaxed">
        Deep dives into production voice &amp; FinTech systems, AI automation prototypes, and open-source builds—how problems were framed, decided, and measured.
      </p>
    </div>

    <!-- Filter Pills -->
    <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter work items">
      {#each filters as filter}
        <button
          type="button"
          aria-pressed={activeFilter === filter}
          on:click={() => (activeFilter = filter)}
          class={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-colors duration-200 border ${
            activeFilter === filter
              ? "bg-violet-500/20 border-violet-400/50 text-white"
              : "bg-[#0c0d21]/40 border-violet-500/10 text-[#8f92b2] hover:text-white hover:border-violet-500/30"
          }`}
        >
          {filter === "All" ? "All" : `${filter}s`.replace("Studys", "Studies")}
        </button>
      {/each}
    </div>
  </div>

  <!-- Responsive Case Study Grid -->
  <div class="case-study-grid">
    {#each filteredStudies as study (study.slug)}
      <article
        class="case-study-card group rounded-2xl border border-violet-500/10 bg-[#0c0d21]/40 hover:border-violet-400/35 hover:bg-[#0c0d21]/65 transition-all duration-300 overflow-hidden"
      >
        {#if study.image}
          <img
            src={study.image}
            alt={`${study.shortTitle} preview`}
            decoding="async"
            class={`w-full border-b border-violet-500/10 bg-[#05060f] ${
              study.imageAspect === "banner"
                ? "aspect-[16/6] object-contain"
                : "aspect-[16/9] object-cover"
            }`}
            loading="lazy"
          />
        {/if}

        <header class="p-6 pb-3 space-y-2.5 text-left">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              {#if study.number}
                <span class="text-[10px] font-extrabold tracking-widest text-violet-300 font-mono">
                  {study.number}
                </span>
              {/if}
              <span
                class={`text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${getStatusClasses(study.status)}`}
              >
                {study.status}
              </span>
            </div>
            <span class="text-[10px] font-bold tracking-widest uppercase text-[#8f92b2]">
              {study.companyOrContext}
            </span>
          </div>

          <h2 class="text-xl sm:text-2xl font-bold text-white leading-snug group-hover:text-violet-200 transition-colors">
            <a href={`/work/${study.slug}`} class="card-link">
              {study.title}
            </a>
          </h2>
        </header>

        <div class="px-6 pb-5 space-y-4 text-left">
          <p class="text-sm text-[#8f92b2] leading-relaxed">
            {study.summary}
          </p>

          <!-- Key Metrics Strip -->
          {#if study.metrics.length > 0}
            <dl class="grid grid-cols-3 gap-2 pt-2 border-t border-violet-500/10">
              {#each study.metrics as metric}
                <div>
                  <dt class="text-[9px] uppercase tracking-wider font-bold text-[#8f92b2] truncate">
                    {metric.label}
                  </dt>
                  <dd class="text-xs sm:text-sm font-extrabold text-white mt-0.5 truncate">
                    {metric.value}
                  </dd>
                </div>
              {/each}
            </dl>
          {/if}

          <!-- Tech Tags -->
          <div class="flex flex-wrap gap-1.5">
            {#each study.tags as tag}
              <span
                class="text-[9px] font-extrabold uppercase tracking-widest text-violet-300 bg-violet-500/5 border border-violet-500/10 px-2 py-0.5 rounded"
              >
                {tag}
              </span>
            {/each}
          </div>
        </div>

        <footer
          class="px-6 py-4 border-t border-violet-500/10 bg-slate-950/30 flex items-center justify-between gap-4"
        >
          <span
            class="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-white group-hover:text-violet-300 transition-colors"
          >
            Read Case Study
            <i
              class="fa-solid fa-arrow-right text-[10px] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            ></i>
          </span>

          {#if study.links?.github}
            <a
              href={study.links.github}
              target="_blank"
              rel="noopener noreferrer"
              class="relative z-10 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-[#8f92b2] hover:text-white transition-colors px-2 py-1 rounded"
            >
              <i class="fa-brands fa-github" aria-hidden="true"></i>
              <span>Repo<span class="visually-hidden"> for {study.shortTitle}</span></span>
            </a>
          {/if}
        </footer>
      </article>
    {/each}
  </div>
</section>

<style>
  .case-study-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 21rem), 1fr));
    gap: 1.75rem;
  }

  .case-study-card {
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .case-study-card footer {
    margin-block-start: auto;
  }

  .case-study-card a.card-link::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  .case-study-card a.card-link:focus-visible {
    outline: none;
  }

  .case-study-card:has(a.card-link:focus-visible) {
    outline: 2px solid #b882ff;
    outline-offset: 3px;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
</style>
