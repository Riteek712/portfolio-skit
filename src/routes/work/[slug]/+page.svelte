<script lang="ts">
  import type { PageData } from "./$types";
  import type { CaseStudy } from "$lib/data/work";
  import { SITE_URL, DEFAULT_OG_IMAGE, serializeJsonLd, getCaseStudySchema } from "$lib/seo";

  export let data: PageData;

  $: ({ study, prevStudy, nextStudy } = data);
  $: pageUrl = `${SITE_URL}/work/${study.slug}`;
  $: ogImage = study.image ? `${SITE_URL}${study.image}` : DEFAULT_OG_IMAGE;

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

<svelte:head>
  <title>{study.title} | Riteek Rakesh</title>
  <meta name="description" content={study.summary} />
  <meta property="og:type" content="article" />
  <meta property="og:url" content={pageUrl} />
  <meta property="og:title" content={`${study.title} | Riteek Rakesh`} />
  <meta property="og:description" content={study.summary} />
  <meta property="og:image" content={ogImage} />
  <meta name="twitter:url" content={pageUrl} />
  <meta name="twitter:title" content={`${study.title} | Riteek Rakesh`} />
  <meta name="twitter:description" content={study.summary} />
  <meta name="twitter:image" content={ogImage} />
  {@html serializeJsonLd(getCaseStudySchema(study))}
</svelte:head>

<article class="pt-28 pb-20 max-w-5xl mx-auto w-full px-6 md:px-12 space-y-12">
  <!-- Breadcrumb / Back navigation -->
  <nav aria-label="Breadcrumb" class="flex items-center justify-between gap-4">
    <a
      href="/work"
      class="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#8f92b2] hover:text-white transition-colors"
    >
      <i class="fa-solid fa-arrow-left text-[10px]" aria-hidden="true"></i>
      <span>All Work</span>
    </a>

    <a
      href="/work#timeline"
      class="text-xs font-bold tracking-widest uppercase text-[#8f92b2] hover:text-violet-300 transition-colors"
    >
      View Timeline
    </a>
  </nav>

  <!-- Case Study Hero -->
  <header class="space-y-6 text-left border-b border-violet-500/10 pb-10">
    <div class="flex flex-wrap items-center gap-3">
      {#if study.number}
        <span class="text-xs font-extrabold tracking-widest text-violet-300 font-mono">
          CASE STUDY {study.number}
        </span>
      {/if}
      <span
        class={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border ${getStatusClasses(study.status)}`}
      >
        {study.status}
      </span>
      {#if study.anonymised}
        <span
          class="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-violet-500/15 bg-violet-500/5 text-violet-300"
        >
          Anonymised Case Study
        </span>
      {/if}
      <span class="text-xs font-bold tracking-widest uppercase text-violet-300">
        {study.companyOrContext}
      </span>
      <span class="text-xs text-[#8f92b2]" aria-hidden="true">•</span>
      <span class="text-xs font-semibold tracking-wider uppercase text-[#8f92b2]">
        {study.domain}
      </span>
    </div>

    <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
      {study.title}
    </h1>

    <p class="text-base sm:text-lg text-[#8f92b2] leading-relaxed max-w-3xl">
      {study.summary}
    </p>

    <!-- Contribution & Links -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
      <div class="space-y-1">
        <div class="text-xs uppercase tracking-widest font-bold text-[#8f92b2]">
          Role: <span class="text-white">{study.role}</span>
        </div>
        <p class="text-xs text-[#8f92b2]">
          <span class="font-bold text-violet-300">My contribution:</span> {study.myContribution}
        </p>
      </div>

      {#if study.links}
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          {#if study.links.github}
            <a
              href={study.links.github}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-lg border border-violet-500/25 bg-[#0c0d21]/60 hover:border-violet-400 px-4 py-2 text-xs font-bold tracking-wider uppercase text-white transition-colors"
            >
              <i class="fa-brands fa-github" aria-hidden="true"></i>
              <span>GitHub Repo</span>
            </a>
          {/if}
          {#if study.links.docs}
            <a
              href={study.links.docs}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-lg bg-violet-500 hover:bg-violet-400 px-4 py-2 text-xs font-bold tracking-wider uppercase text-white transition-colors"
            >
              <span>Documentation</span>
              <i class="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i>
            </a>
          {/if}
        </div>
      {/if}
    </div>

    <!-- Key Metrics -->
    {#if study.metrics.length > 0}
      <dl class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
        {#each study.metrics as metric}
          <div class="rounded-xl border border-violet-500/15 bg-[#0c0d21]/40 p-4">
            <dt class="text-[10px] uppercase tracking-widest font-bold text-[#8f92b2]">
              {metric.label}
            </dt>
            <dd class="text-xl sm:text-2xl font-extrabold text-white mt-1">
              {metric.value}
            </dd>
          </div>
        {/each}
      </dl>
    {/if}
  </header>

  <!-- Optional Preview Image -->
  {#if study.image}
    <div class="rounded-2xl overflow-hidden border border-violet-500/15 bg-[#05060f] p-2 shadow-2xl">
      <img
        src={study.image}
        alt={`${study.shortTitle} architecture and system preview`}
        class={`w-full rounded-xl ${
          study.imageAspect === "banner"
            ? "aspect-[16/6] object-contain"
            : "aspect-[16/9] object-cover"
        }`}
      />
    </div>
  {/if}

  <!-- Deep-Dive Content -->
  <div class="space-y-10 text-left">
    <!-- 01: The Problem -->
    <section class="rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-6 sm:p-8 space-y-4">
      <span class="text-[10px] font-extrabold uppercase tracking-widest text-pink-400">
        01 / THE PROBLEM
      </span>
      <h2 class="text-2xl font-extrabold text-white">What needed solving</h2>
      <div class="space-y-3 text-sm sm:text-base text-[#8f92b2] leading-relaxed">
        {#each study.problem as paragraph}
          <p>{paragraph}</p>
        {/each}
      </div>
    </section>

    <!-- 02: What I Did — The Decisions -->
    <section class="space-y-5">
      <div class="space-y-2">
        <span class="text-[10px] font-extrabold uppercase tracking-widest text-violet-400">
          02 / WHAT I DID — THE DECISIONS
        </span>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white">
          Engineering &amp; Architecture Decisions
        </h2>
        <p class="text-sm sm:text-base text-[#8f92b2] leading-relaxed">
          {study.decisionsIntro}
        </p>
      </div>

      <div
        class={`grid grid-cols-1 gap-6 ${
          study.decisions.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
        }`}
      >
        {#each study.decisions as decision, index}
          <div class="rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-6 sm:p-7 space-y-3">
            <span class="text-[10px] font-extrabold uppercase tracking-widest text-violet-300">
              Decision 0{index + 1}
            </span>
            <h3 class="text-lg font-bold text-white leading-snug">
              {decision.title}
            </h3>
            <p class="text-sm text-[#8f92b2] leading-relaxed">
              {decision.description}
            </p>
          </div>
        {/each}
      </div>

      {#if study.keyInsight}
        <aside class="rounded-2xl border border-violet-400/25 bg-violet-500/5 p-6 space-y-1.5">
          <span class="text-[10px] font-extrabold uppercase tracking-widest text-violet-300">
            CORE PRINCIPLE
          </span>
          <p class="text-sm sm:text-base font-medium text-white leading-relaxed">
            {study.keyInsight}
          </p>
        </aside>
      {/if}
    </section>

    <!-- 03: What Changed & 04: What I Would Do Differently -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <section class="lg:col-span-6 rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-6 sm:p-8 space-y-4">
        <span class="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
          03 / WHAT CHANGED
        </span>
        <h2 class="text-xl font-bold text-white">Outcomes &amp; Validation</h2>
        <ul class="space-y-2.5 text-sm sm:text-base text-[#8f92b2] leading-relaxed list-disc pl-5">
          {#each study.whatChanged as item}
            <li>{item}</li>
          {/each}
        </ul>
      </section>

      <section class="lg:col-span-6 rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-6 sm:p-8 space-y-4">
        <span class="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
          04 / RETROSPECTIVE
        </span>
        <h2 class="text-xl font-bold text-white">What I Would Do Differently</h2>
        <div class="space-y-3 text-sm sm:text-base text-[#8f92b2] leading-relaxed">
          {#each study.wouldDoDifferently as paragraph}
            <p>{paragraph}</p>
          {/each}
        </div>
      </section>
    </div>

    <!-- Tech Stack & Scope/Confidentiality Footnote -->
    <section class="rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 p-6 sm:p-8 space-y-5">
      <div class="space-y-3">
        <span class="text-[10px] font-extrabold uppercase tracking-widest text-violet-400">
          TECHNOLOGIES
        </span>
        <div class="flex flex-wrap gap-2">
          {#each study.tags as tag}
            <span
              class="text-[10px] font-extrabold uppercase tracking-widest text-violet-300 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-md"
            >
              {tag}
            </span>
          {/each}
        </div>
      </div>

      {#if study.footnote}
        <p class="text-xs text-[#8f92b2] pt-4 border-t border-violet-500/10 italic">
          {study.footnote}
        </p>
      {/if}
    </section>
  </div>

  <!-- Prev / Next Case Study Navigation -->
  <nav
    aria-label="Case study pagination"
    class="pt-10 border-t border-violet-500/10 grid grid-cols-1 sm:grid-cols-2 gap-4"
  >
    {#if prevStudy}
      <a
        href={`/work/${prevStudy.slug}`}
        class="group rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 hover:border-violet-400/35 p-5 text-left transition-colors"
      >
        <div class="text-[10px] font-bold tracking-widest uppercase text-[#8f92b2]">
          ← Previous
        </div>
        <div class="text-base font-bold text-white group-hover:text-violet-300 transition-colors mt-1">
          {prevStudy.shortTitle}
        </div>
      </a>
    {:else}
      <div></div>
    {/if}

    {#if nextStudy}
      <a
        href={`/work/${nextStudy.slug}`}
        class="group rounded-2xl border border-violet-500/10 bg-[#0c0d21]/30 hover:border-violet-400/35 p-5 text-left sm:text-right transition-colors"
      >
        <div class="text-[10px] font-bold tracking-widest uppercase text-[#8f92b2]">
          Next →
        </div>
        <div class="text-base font-bold text-white group-hover:text-violet-300 transition-colors mt-1">
          {nextStudy.shortTitle}
        </div>
      </a>
    {/if}
  </nav>
</article>
