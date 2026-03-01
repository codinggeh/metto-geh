<!--
  HourlyForecast.svelte — Horizontal scrolling hourly forecast
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import { SITE } from '$lib/constants/site';
	import { weatherData } from '$lib/stores/weather';
</script>

{#if $weatherData && $weatherData.hourly.length > 0}
	<div class="glass rounded-3xl p-5 sm:p-6 bento-widget">
		<h2 class="text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">
			{SITE.ui.widgets.hourly}
		</h2>

		<div class="flex gap-1 overflow-x-auto hide-scrollbar pb-1 -mx-1 px-1">
			{#each $weatherData.hourly as item, i (i)}
				<div
					class="flex-none flex flex-col items-center gap-2 py-3 px-3 rounded-2xl transition-all duration-200 hover:bg-white/10 cursor-default min-w-[4.5rem]
						{i === 0 ? 'bg-white/10' : ''}"
				>
					<span class="text-[0.7rem] font-medium text-white/60 whitespace-nowrap">{item.hour}</span>

					{#if item.precipitationProbability > 20}
						<span class="text-[0.65rem] text-blue-300 font-medium"
							>{item.precipitationProbability}%</span
						>
					{/if}

					<span class="text-xl">{item.icon}</span>
					<span class="text-sm font-semibold text-white tabular-nums">{item.temperature}°</span>
				</div>
			{/each}
		</div>
	</div>
{/if}
