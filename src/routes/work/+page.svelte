<script lang="ts">
  import CaseStudyGrid from "../../components/Work/CaseStudyGrid.svelte";
  import ExperienceTimeline from "../../components/Work/ExperienceTimeline.svelte";
</script>

<svelte:head>
  <title>Work &amp; Timeline | Riteek Rakesh</title>
  <meta
    name="description"
    content="Case studies, production engineering systems, and career timeline of Riteek Rakesh."
  />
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
