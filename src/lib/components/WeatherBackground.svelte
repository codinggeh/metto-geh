<!--
  WeatherBackground.svelte — Dynamic cinematic weather background
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import { backgroundGradient, currentCondition, isNight } from '$lib/stores/weather';
	import { onMount } from 'svelte';

	let particles = $state<
		{ id: number; x: number; delay: number; duration: number; size: number }[]
	>([]);
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
	});

	// Generate rain/snow particles
	$effect(() => {
		const condition = $currentCondition;
		if (condition === 'rain' || condition === 'drizzle' || condition === 'thunderstorm') {
			particles = Array.from({ length: 60 }, (_, i) => ({
				id: i,
				x: Math.random() * 100,
				delay: Math.random() * 3,
				duration: 0.8 + Math.random() * 0.6,
				size: 1 + Math.random() * 2
			}));
		} else if (condition === 'snow') {
			particles = Array.from({ length: 40 }, (_, i) => ({
				id: i,
				x: Math.random() * 100,
				delay: Math.random() * 5,
				duration: 3 + Math.random() * 4,
				size: 3 + Math.random() * 5
			}));
		} else {
			particles = [];
		}
	});
</script>

<!-- Full-screen gradient background -->
<div
	class="fixed inset-0 -z-10 transition-all duration-[2000ms] ease-out bg-gradient-to-br {$backgroundGradient}"
>
	<!-- Overlay for legibility -->
	<div class="absolute inset-0 bg-black/20"></div>

	<!-- Night stars -->
	{#if $isNight && mounted}
		<div class="absolute inset-0 overflow-hidden">
			{#each Array(30) as _, i (i)}
				<div
					class="absolute rounded-full bg-white animate-pulse-glow"
					style="
						left: {Math.random() * 100}%;
						top: {Math.random() * 70}%;
						width: {1 + Math.random() * 2}px;
						height: {1 + Math.random() * 2}px;
						animation-delay: {Math.random() * 4}s;
						opacity: {0.3 + Math.random() * 0.5};
					"
				></div>
			{/each}
		</div>
	{/if}

	<!-- Rain particles -->
	{#if ($currentCondition === 'rain' || $currentCondition === 'drizzle' || $currentCondition === 'thunderstorm') && mounted}
		<div class="absolute inset-0 overflow-hidden pointer-events-none">
			{#each particles as p (p.id)}
				<div
					class="absolute bg-blue-200/40 rounded-full animate-rain"
					style="
						left: {p.x}%;
						width: {p.size}px;
						height: {p.size * 8}px;
						animation-delay: {p.delay}s;
						animation-duration: {p.duration}s;
					"
				></div>
			{/each}
		</div>
	{/if}

	<!-- Snow particles -->
	{#if $currentCondition === 'snow' && mounted}
		<div class="absolute inset-0 overflow-hidden pointer-events-none">
			{#each particles as p (p.id)}
				<div
					class="absolute bg-white/60 rounded-full animate-snow"
					style="
						left: {p.x}%;
						width: {p.size}px;
						height: {p.size}px;
						animation-delay: {p.delay}s;
						animation-duration: {p.duration}s;
					"
				></div>
			{/each}
		</div>
	{/if}

	<!-- Thunderstorm flash -->
	{#if $currentCondition === 'thunderstorm' && mounted}
		<div class="absolute inset-0 bg-white/5 animate-pulse pointer-events-none"></div>
	{/if}

	<!-- Fog overlay -->
	{#if $currentCondition === 'foggy' && mounted}
		<div class="absolute inset-0 bg-white/10 backdrop-blur-sm pointer-events-none"></div>
	{/if}
</div>
