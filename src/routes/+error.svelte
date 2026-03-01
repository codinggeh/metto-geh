<!--
  +error.svelte — Error page
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import { page } from '$app/stores';
	import { SITE } from '$lib/constants/site';
</script>

<svelte:head>
	<title>Error | {SITE.meta.title}</title>
</svelte:head>

<div class="flex items-center justify-center min-h-screen px-4">
	<div class="glass rounded-3xl p-10 text-center max-w-md">
		<div class="text-6xl mb-4">⛈️</div>
		<h1 class="text-4xl font-light text-white mb-2">
			{$page.status}
		</h1>
		<p class="text-white/60 mb-6">
			{$page.error?.message || 'Something went wrong with the weather forecast.'}
		</p>
		<a
			href="/"
			class="inline-flex items-center gap-2 px-6 py-3 glass-strong rounded-2xl text-sm font-medium text-white hover:bg-white/15 transition-colors"
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
				/>
			</svg>
			Back to Forecast
		</a>
	</div>
</div>
