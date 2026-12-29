<script lang="ts">
  import Hero from "../components/Hero/Hero.svelte";
  import {
    SITE_URL,
    serializeJsonLd,
    getPersonSchema,
    getWebSiteSchema,
    getProfilePageSchema
  } from "$lib/seo";

  const title = "Riteek Rakesh | AI & GTM Engineer Building AI Products";
  const description =
    "Riteek Rakesh is an AI & GTM Engineer building production AI systems, voice AI pipelines, intelligent agents and B2B growth automation.";
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={`${SITE_URL}/`} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta name="twitter:url" content={`${SITE_URL}/`} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  {@html serializeJsonLd([getPersonSchema(), getWebSiteSchema(), getProfilePageSchema()])}
</svelte:head>

<Hero />
