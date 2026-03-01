<!--
  WeatherDetails.svelte — Bento grid atmospheric condition widgets
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import { SITE } from '$lib/constants/site';
	import { weatherData, tweenedHumidity, tweenedWind, tweenedUV } from '$lib/stores/weather';

	function getWindDirection(deg: number): string {
		const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
		return dirs[Math.round(deg / 45) % 8];
	}

	function getUVLevel(uv: number): { label: string; color: string } {
		if (uv <= 2) return { label: 'Low', color: 'text-green-400' };
		if (uv <= 5) return { label: 'Moderate', color: 'text-yellow-400' };
		if (uv <= 7) return { label: 'High', color: 'text-orange-400' };
		if (uv <= 10) return { label: 'Very High', color: 'text-red-400' };
		return { label: 'Extreme', color: 'text-purple-400' };
	}
</script>

{#if $weatherData}
	{@const uv = getUVLevel($weatherData.current.uvIndex)}
	<div class="grid grid-cols-2 gap-3 sm:gap-4">
		<!-- Humidity -->
		<div class="glass rounded-3xl p-5 bento-widget group hover:bg-white/[0.08] transition-colors">
			<h3
				class="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2"
			>
				<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
					/>
				</svg>
				{SITE.ui.widgets.humidity}
			</h3>
			<div class="text-3xl sm:text-4xl font-light text-white tabular-nums">
				{Math.round($tweenedHumidity)}<span class="text-lg text-white/50">%</span>
			</div>
			<!-- Humidity arc -->
			<div class="mt-4 relative h-2 bg-white/10 rounded-full overflow-hidden">
				<div
					class="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-300 transition-all duration-700"
					style="width: {$weatherData.current.humidity}%"
				></div>
			</div>
			<p class="text-xs text-white/40 mt-2">
				{$weatherData.current.humidity > 70
					? 'Humid conditions'
					: $weatherData.current.humidity > 40
						? 'Comfortable'
						: 'Dry atmosphere'}
			</p>
		</div>

		<!-- Wind -->
		<div class="glass rounded-3xl p-5 bento-widget group hover:bg-white/[0.08] transition-colors">
			<h3
				class="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2"
			>
				<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M14 5l7 7m0 0l-7 7m7-7H3"
					/>
				</svg>
				{SITE.ui.widgets.wind}
			</h3>
			<div class="text-3xl sm:text-4xl font-light text-white tabular-nums">
				{Math.round($tweenedWind)}<span class="text-lg text-white/50"> km/h</span>
			</div>
			<!-- Wind compass -->
			<div class="mt-4 flex items-center gap-3">
				<div
					class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center relative"
				>
					<div
						class="absolute w-0.5 h-4 bg-white/70 rounded-full origin-bottom transition-transform duration-700"
						style="transform: rotate({$weatherData.current.windDirection}deg)"
					></div>
					<div class="w-1.5 h-1.5 rounded-full bg-white/50"></div>
				</div>
				<span class="text-sm text-white/60">
					{getWindDirection($weatherData.current.windDirection)} direction
				</span>
			</div>
		</div>

		<!-- UV Index -->
		<div class="glass rounded-3xl p-5 bento-widget group hover:bg-white/[0.08] transition-colors">
			<h3
				class="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2"
			>
				<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"
					/>
				</svg>
				{SITE.ui.widgets.uv}
			</h3>
			<div class="text-3xl sm:text-4xl font-light text-white tabular-nums">
				{Math.round($tweenedUV * 10) / 10}
			</div>
			<p class="text-sm {uv.color} font-medium mt-1">{uv.label}</p>
			<!-- UV scale -->
			<div class="mt-3 relative h-2 bg-white/10 rounded-full overflow-hidden">
				<div
					class="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-green-400 via-yellow-400 via-orange-400 to-red-500 transition-all duration-700"
					style="width: {Math.min(($weatherData.current.uvIndex / 11) * 100, 100)}%"
				></div>
			</div>
		</div>

		<!-- Sunrise/Sunset -->
		<div class="glass rounded-3xl p-5 bento-widget group hover:bg-white/[0.08] transition-colors">
			<h3
				class="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2"
			>
				<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
					/>
				</svg>
				Sun
			</h3>
			<div class="space-y-4">
				<div>
					<div class="text-xs text-white/40 mb-1">Sunrise</div>
					<div class="text-xl font-light text-white flex items-center gap-2">
						<span class="text-yellow-400">↑</span>
						{$weatherData.sunrise}
					</div>
				</div>
				<div>
					<div class="text-xs text-white/40 mb-1">Sunset</div>
					<div class="text-xl font-light text-white flex items-center gap-2">
						<span class="text-orange-400">↓</span>
						{$weatherData.sunset}
					</div>
				</div>
			</div>
		</div>

		<!-- Precipitation -->
		<div
			class="glass rounded-3xl p-5 bento-widget col-span-2 group hover:bg-white/[0.08] transition-colors"
		>
			<h3
				class="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2"
			>
				<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
					/>
				</svg>
				Precipitation
			</h3>
			<div class="flex items-end gap-6">
				<div>
					<div class="text-3xl sm:text-4xl font-light text-white tabular-nums">
						{$weatherData.current.precipitation}<span class="text-lg text-white/50"> mm</span>
					</div>
					<p class="text-xs text-white/40 mt-1">Current rainfall</p>
				</div>
				{#if $weatherData.daily[0]}
					<div>
						<div class="text-xl font-light text-white/70 tabular-nums">
							{$weatherData.daily[0].precipitationSum}<span class="text-sm text-white/40"> mm</span>
						</div>
						<p class="text-xs text-white/40 mt-1">Today's total</p>
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}
