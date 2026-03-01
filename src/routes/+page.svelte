<!--
  +page.svelte — Main weather dashboard
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { SITE } from '$lib/constants/site';
	import { weatherData, isLoading, weatherError, syncTweenedValues } from '$lib/stores/weather';
	import type { Location } from '$lib/types/weather';
	import type { PageData } from './$types';

	import SearchBar from '$lib/components/SearchBar.svelte';
	import CurrentWeather from '$lib/components/CurrentWeather.svelte';
	import HourlyForecast from '$lib/components/HourlyForecast.svelte';
	import DailyForecast from '$lib/components/DailyForecast.svelte';
	import WeatherDetails from '$lib/components/WeatherDetails.svelte';

	import { SvelteURLSearchParams } from 'svelte/reactivity';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
	let widgetsContainer = $state<HTMLDivElement | null>(null);
	let hasAnimated = $state(false);

	// Sync weather data into stores whenever data changes
	$effect(() => {
		if (data.weather) {
			$weatherData = data.weather;
			syncTweenedValues(data.weather);
		}
		if (data.error) {
			$weatherError = data.error;
		}
	});

	// GSAP stagger animation on mount
	onMount(() => {
		if (widgetsContainer && !hasAnimated) {
			const widgets = widgetsContainer.querySelectorAll('.bento-widget');
			gsap.fromTo(
				widgets,
				{
					opacity: 0,
					y: 40,
					scale: 0.95
				},
				{
					opacity: 1,
					y: 0,
					scale: 1,
					duration: 0.6,
					stagger: 0.08,
					ease: 'power3.out',
					delay: 0.2
				}
			);
			hasAnimated = true;
		}
	});

	// Re-run GSAP when data.weather changes (city switch)
	$effect(() => {
		if (data.weather && widgetsContainer && hasAnimated) {
			// Quick re-animate on city switch
			const widgets = widgetsContainer.querySelectorAll('.bento-widget');
			gsap.fromTo(
				widgets,
				{ opacity: 0.5, y: 15 },
				{
					opacity: 1,
					y: 0,
					duration: 0.4,
					stagger: 0.05,
					ease: 'power2.out'
				}
			);
		}
	});

	async function handleCitySelect(location: Location) {
		$isLoading = true;
		const params = new SvelteURLSearchParams({
			lat: location.latitude.toString(),
			lon: location.longitude.toString(),
			name: location.name,
			country: location.country,
			tz: location.timezone
		});
		if (location.admin1) params.set('admin1', location.admin1);

		await goto(`/?${params}`, { invalidateAll: true });
		$isLoading = false;
	}
</script>

<svelte:head>
	{#if data.weather}
		<title
			>{data.weather.location.name} — {data.weather.current.temperature}° | {SITE.meta.title}</title
		>
		<meta
			name="description"
			content="{data.weather.current.description} in {data.weather.location.name}. Currently {data
				.weather.current.temperature}°C. Engineered by codinggeh.com."
		/>
	{/if}
</svelte:head>

<div class="max-w-2xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-24">
	<!-- Logo / Title -->
	<div class="text-center mb-6">
		<h2 class="text-xs font-bold uppercase tracking-[0.3em] text-white/30">
			{SITE.ui.title}
		</h2>
	</div>

	<!-- Search -->
	<SearchBar onSelectCity={handleCitySelect} currentCity={data.weather?.location.name} />

	<!-- Error state -->
	{#if $weatherError && !data.weather}
		<div class="glass rounded-3xl p-8 text-center mt-10">
			<span class="text-4xl mb-3 block">⚠️</span>
			<p class="text-white/70">{$weatherError}</p>
		</div>
	{/if}

	<!-- Weather Content -->
	{#if data.weather}
		<!-- Current Temp Hero -->
		<CurrentWeather />

		<!-- Bento Widgets -->
		<div bind:this={widgetsContainer} class="space-y-3 sm:space-y-4 mt-4">
			<HourlyForecast />
			<DailyForecast />
			<WeatherDetails />
		</div>
	{:else if !$weatherError}
		<!-- Loading skeleton -->
		<div class="mt-16 space-y-6">
			<div class="text-center">
				<div
					class="w-16 h-16 border-2 border-white/10 border-t-white/40 rounded-full animate-spin mx-auto"
				></div>
				<p class="text-white/40 mt-4 text-sm">Loading weather data...</p>
			</div>
		</div>
	{/if}
</div>
