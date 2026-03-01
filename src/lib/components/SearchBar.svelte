<!--
  SearchBar.svelte — City search with autocomplete
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import { SITE, DEFAULT_CITIES } from '$lib/constants/site';
	import type { Location } from '$lib/types/weather';
	import { isLoading } from '$lib/stores/weather';
	import { fly, fade } from 'svelte/transition';

	interface Props {
		onSelectCity: (location: Location) => void;
		currentCity?: string;
	}

	let { onSelectCity, currentCity = '' }: Props = $props();

	let query = $state('');
	let results = $state<Location[]>([]);
	let showDropdown = $state(false);
	let searching = $state(false);
	let debounceTimer: ReturnType<typeof setTimeout>;
	let inputEl = $state<HTMLInputElement | null>(null);

	function handleInput() {
		clearTimeout(debounceTimer);
		if (query.length < 2) {
			results = [];
			showDropdown = false;
			return;
		}
		searching = true;
		showDropdown = true;
		debounceTimer = setTimeout(async () => {
			try {
				// Call Open-Meteo Geocoding API directly from the browser (bypasses server network restrictions)
				const params = new URLSearchParams({
					name: query,
					count: '8',
					language: 'en',
					format: 'json'
				});
				const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
				if (res.ok) {
					const data = await res.json();
					results = (data.results ?? []).map(
						(r: {
							name: string;
							country: string;
							admin1?: string;
							latitude: number;
							longitude: number;
							timezone: string;
						}) => ({
							name: r.name,
							country: r.country,
							admin1: r.admin1,
							latitude: r.latitude,
							longitude: r.longitude,
							timezone: r.timezone
						})
					);
				}
			} catch {
				results = [];
			}
			searching = false;
		}, 350);
	}

	function selectCity(location: Location) {
		query = '';
		results = [];
		showDropdown = false;
		inputEl?.blur();
		onSelectCity(location);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			showDropdown = false;
			query = '';
			inputEl?.blur();
		}
	}

	function handleBlur() {
		setTimeout(() => {
			showDropdown = false;
		}, 200);
	}
</script>

<div class="relative w-full max-w-md mx-auto">
	<!-- Search Input -->
	<div
		class="glass-strong rounded-2xl overflow-hidden flex items-center px-4 gap-3 transition-all duration-300 focus-within:ring-2 focus-within:ring-white/30"
	>
		<svg
			class="w-5 h-5 text-white/50 shrink-0"
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
			/>
		</svg>
		<input
			bind:this={inputEl}
			bind:value={query}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onblur={handleBlur}
			onfocus={() => query.length >= 2 && (showDropdown = true)}
			placeholder={SITE.ui.searchPlaceholder}
			class="w-full bg-transparent py-3.5 text-sm text-white placeholder-white/40 outline-none"
			type="text"
			aria-label="Search for a city"
			autocomplete="off"
		/>
		{#if $isLoading}
			<div
				class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0"
			></div>
		{/if}
	</div>

	<!-- Quick City Chips -->
	{#if !showDropdown}
		<div class="flex flex-wrap gap-2 mt-3 justify-center" in:fade={{ duration: 200 }}>
			{#each DEFAULT_CITIES as city (city.name)}
				<button
					onclick={() => selectCity(city)}
					class="text-xs px-3 py-1.5 rounded-full transition-all duration-200
						{currentCity === city.name
						? 'bg-white/20 text-white border border-white/30'
						: 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/15 hover:text-white'}"
				>
					{city.name}
				</button>
			{/each}
		</div>
	{/if}

	<!-- Dropdown Results -->
	{#if showDropdown}
		<div
			class="absolute top-full left-0 right-0 mt-2 glass-strong rounded-2xl overflow-hidden z-50 shadow-2xl"
			transition:fly={{ y: -8, duration: 200 }}
		>
			{#if searching}
				<div class="px-4 py-6 text-center text-white/40 text-sm">
					<div
						class="w-5 h-5 border-2 border-white/20 border-t-white/60 rounded-full animate-spin mx-auto mb-2"
					></div>
					Searching...
				</div>
			{:else if results.length === 0 && query.length >= 2}
				<div class="px-4 py-6 text-center text-white/40 text-sm">
					No cities found for "{query}"
				</div>
			{:else}
				{#each results as location, i (i)}
					<button
						class="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-3 border-b border-white/5 last:border-0"
						onclick={() => selectCity(location)}
						in:fly={{ y: 10, delay: i * 30, duration: 150 }}
					>
						<span class="text-lg">📍</span>
						<div>
							<div class="text-sm font-medium text-white">{location.name}</div>
							<div class="text-xs text-white/50">
								{location.admin1 ? `${location.admin1}, ` : ''}{location.country}
							</div>
						</div>
					</button>
				{/each}
			{/if}
		</div>
	{/if}
</div>
