<!--
  DailyForecast.svelte — 7-day forecast bento widget
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import { SITE } from '$lib/constants/site';
	import { weatherData } from '$lib/stores/weather';
</script>

{#if $weatherData && $weatherData.daily.length > 0}
	<div class="glass rounded-3xl p-5 sm:p-6 bento-widget">
		<h2 class="text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">
			{SITE.ui.widgets.daily}
		</h2>

		<div class="space-y-1">
			{#each $weatherData.daily as day, i (i)}
				{@const range =
					$weatherData.daily.reduce((max, d) => Math.max(max, d.tempMax), -Infinity) -
					$weatherData.daily.reduce((min, d) => Math.min(min, d.tempMin), Infinity)}
				{@const minAll = $weatherData.daily.reduce((min, d) => Math.min(min, d.tempMin), Infinity)}
				{@const left = range > 0 ? ((day.tempMin - minAll) / range) * 100 : 0}
				{@const width = range > 0 ? ((day.tempMax - day.tempMin) / range) * 100 : 100}
				<div
					class="flex items-center gap-3 py-2.5 px-2 rounded-xl transition-colors hover:bg-white/5
						{i === 0 ? 'bg-white/5' : ''}
						{i < $weatherData.daily.length - 1 ? 'border-b border-white/5' : ''}"
				>
					<!-- Day Name -->
					<span class="w-12 text-sm font-medium text-white/80 shrink-0">{day.dayName}</span>

					<!-- Icon -->
					<span class="text-xl w-8 text-center">{day.icon}</span>

					<!-- Precipitation -->
					<span class="text-xs text-blue-300 w-10 text-right tabular-nums shrink-0">
						{day.precipitationProbability > 0 ? `${day.precipitationProbability}%` : ''}
					</span>

					<!-- Temperature Bar -->
					<div class="flex-1 flex items-center gap-2">
						<span class="text-sm text-white/50 tabular-nums w-8 text-right">{day.tempMin}°</span>
						<div class="flex-1 h-1 rounded-full bg-white/10 relative overflow-hidden">
							<div
								class="absolute top-0 h-full rounded-full bg-gradient-to-r from-blue-400 via-yellow-300 to-orange-400"
								style="left: {left}%; width: {Math.max(width, 8)}%"
							></div>
						</div>
						<span class="text-sm font-medium text-white tabular-nums w-8">{day.tempMax}°</span>
					</div>
				</div>
			{/each}
		</div>
	</div>
{/if}
