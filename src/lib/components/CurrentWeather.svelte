<!--
  CurrentWeather.svelte — Main temperature hero display with tweened numbers
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import { tweenedTemp, tweenedFeelsLike, weatherData } from '$lib/stores/weather';

	let containerEl = $state<HTMLDivElement | null>(null);
</script>

{#if $weatherData}
	<div bind:this={containerEl} class="text-center py-6 sm:py-10">
		<!-- Location Name -->
		<div class="flex items-center justify-center gap-2 mb-2">
			<svg class="w-4 h-4 text-white/60" fill="currentColor" viewBox="0 0 20 20">
				<path
					fill-rule="evenodd"
					d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
					clip-rule="evenodd"
				/>
			</svg>
			<h1 class="text-lg sm:text-xl font-medium text-white/80 tracking-wide">
				{$weatherData.location.name}, {$weatherData.location.country}
			</h1>
		</div>

		<!-- Main Temperature -->
		<div class="relative">
			<span
				class="text-[8rem] sm:text-[10rem] lg:text-[12rem] font-extralight leading-none tabular-nums tracking-tighter text-white drop-shadow-2xl"
			>
				{Math.round($tweenedTemp)}°
			</span>
		</div>

		<!-- Weather Description -->
		<div class="flex items-center justify-center gap-2 mt-2">
			<span class="text-3xl">{$weatherData.current.icon}</span>
			<span class="text-lg sm:text-xl font-light text-white/90"
				>{$weatherData.current.description}</span
			>
		</div>

		<!-- Feels Like + High/Low -->
		<div class="flex items-center justify-center gap-4 mt-3 text-sm text-white/60">
			<span>Feels like {Math.round($tweenedFeelsLike)}°</span>
			{#if $weatherData.daily.length > 0}
				<span class="w-px h-3 bg-white/20"></span>
				<span>
					H: {$weatherData.daily[0].tempMax}° &nbsp; L: {$weatherData.daily[0].tempMin}°
				</span>
			{/if}
		</div>
	</div>
{/if}
