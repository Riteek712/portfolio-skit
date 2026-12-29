<script lang="ts">
  import CaseStudyGrid from "../../components/Work/CaseStudyGrid.svelte";
  import ExperienceTimeline from "../../components/Work/ExperienceTimeline.svelte";
  import { SITE_URL } from "$lib/seo";

  const title = "Work, Case Studies & Experience | Riteek Rakesh";
  const description =
    "Production case studies in Voice AI pipelines, LLM customer support systems, AI-powered B2B prospecting, and software engineering experience of Riteek Rakesh.";
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={`${SITE_URL}/work`} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta name="twitter:url" content={`${SITE_URL}/work`} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
</svelte:head>

<div class="pt-28 pb-20 max-w-7xl mx-auto w-full px-6 md:px-12 space-y-20">
  <!-- Quick in-page jump link to timeline -->
  <div class="flex flex-wrap items-center justify-between gap-4 border-b border-violet-500/10 pb-4">
    <nav aria-label="Work sections" class="flex items-center gap-6 text-xs font-bold tracking-widest uppercase">
      <span class="text-white">Case Studies</span>
      <a
        href="#timeline"
        class="text-[#8f92b2] hover:text-violet-300 transition-colors"
      >
        Experience Timeline ↓
      </a>
    </nav>
    <a
      href="/contact"
      class="text-xs font-bold tracking-widest uppercase text-violet-300 hover:text-white transition-colors"
    >
      Get in touch →
    </a>
  </div>

  <CaseStudyGrid />
  <ExperienceTimeline />
</div>
