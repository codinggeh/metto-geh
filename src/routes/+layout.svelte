<!--
  +layout.svelte — Root layout with SEO injection & JSON-LD
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import '../app.css';
	import { SITE, JSON_LD_WEB_APPLICATION, JSON_LD_WEBSITE } from '$lib/constants/site';
	import Footer from '$lib/components/Footer.svelte';
	import WeatherBackground from '$lib/components/WeatherBackground.svelte';

	interface Props {
		children: import('svelte').Snippet;
	}

	let { children }: Props = $props();

	const jsonLdWebApp = JSON.stringify(JSON_LD_WEB_APPLICATION);
	const jsonLdWebsite = JSON_LD_WEBSITE ? JSON.stringify(JSON_LD_WEBSITE) : '';
</script>

<svelte:head>
	<title>{SITE.meta.title}</title>
	<meta name="description" content={SITE.meta.description} />
	<meta name="keywords" content={SITE.developer.seoKeywords} />
	<meta name="author" content={SITE.developer.name} />
	<meta name="creator" content={SITE.developer.name} />
	<meta name="publisher" content={SITE.developer.name} />

	<!-- Open Graph -->
	<meta property="og:title" content={SITE.meta.title} />
	<meta property="og:description" content={SITE.meta.description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE.ui.title} />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={SITE.meta.title} />
	<meta name="twitter:description" content={SITE.meta.description} />
	<meta name="twitter:creator" content="@codinggeh" />

	<!-- JSON-LD Structured Data -->
	{#if jsonLdWebApp}
		<script type="application/ld+json">
			{@html jsonLdWebApp}
		</script>
	{/if}
	{#if jsonLdWebsite}
		<script type="application/ld+json">
			{@html jsonLdWebsite}
		</script>
	{/if}
</svelte:head>

<WeatherBackground />

<div class="relative min-h-screen flex flex-col">
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
