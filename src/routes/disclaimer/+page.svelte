<!--
  Disclaimer & Acknowledgements page
  MettoGeh — Engineered by codinggeh.com
-->
<script lang="ts">
	import { SITE } from '$lib/constants/site';
</script>

<svelte:head>
	<title>Disclaimer & Acknowledgements | MettoGeh by {SITE.developer.name}</title>
	<meta
		name="description"
		content="Disclaimer and Acknowledgements for MettoGeh, a portfolio project by {SITE.developer
			.name}"
	/>
</svelte:head>

<div class="min-h-[85vh] pt-28 pb-32 px-4 md:px-8 max-w-screen-md mx-auto">
	<a href="/" class="text-sm text-gray-400 hover:text-white transition-colors mb-8 inline-block"
		>← Back to Forecast</a
	>

	<h1
		class="text-3xl md:text-5xl font-black mb-10 text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500"
	>
		Disclaimer & Acknowledgements
	</h1>

	<div
		class="space-y-8 text-gray-300 leading-relaxed rounded-2xl glass p-6 md:p-10 border border-white/5 shadow-2xl"
	>
		<section>
			<p class="text-lg">
				This platform is a <strong class="text-white">non-commercial portfolio showcase</strong> built
				strictly for educational and demonstration purposes. All weather data, forecasts, and related
				content are provided 'as is' via the public Open-Meteo API.
			</p>
			<p class="mt-4">
				We do not guarantee the accuracy or reliability of the weather data displayed. This
				application should not be used as a primary source for weather-critical decisions. For
				official forecasts, please consult your local meteorological agency.
			</p>
		</section>

		<hr class="border-white/5" />

		<!-- Data & Content -->
		<section>
			<h2 class="text-xl font-bold text-white mb-3 flex items-center gap-2">
				<svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24"
					><path
						d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
					/></svg
				>
				Weather Data
			</h2>
			<p>
				All weather data is provided by the <a
					href="https://open-meteo.com/"
					target="_blank"
					rel="noopener noreferrer"
					class="text-primary hover:underline">Open-Meteo API</a
				>. This product uses the Open-Meteo API but is not endorsed or certified by Open-Meteo.
				Weather forecasts, historical data, and geocoding results are sourced from various national
				weather services and are subject to their respective terms and conditions.
			</p>
		</section>

		<!-- Geocoding -->
		<section>
			<h2 class="text-xl font-bold text-white mb-3 flex items-center gap-2">
				<svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24"
					><path
						d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
					/></svg
				>
				Geocoding & Location
			</h2>
			<p>
				City search and geocoding functionality is powered by the Open-Meteo Geocoding API. Location
				data, including city names, coordinates, and administrative regions, are provided as-is for
				identification purposes only.
			</p>
		</section>

		<!-- Purpose -->
		<section>
			<h2 class="text-xl font-bold text-white mb-3 flex items-center gap-2">
				<svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24"
					><path
						d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"
					/></svg
				>
				Project Purpose
			</h2>
			<p>
				MettoGeh is a front-end engineering portfolio project demonstrating modern web technologies
				including <strong class="text-white">SvelteKit</strong>,
				<strong class="text-white">RESTful API integration</strong>,
				<strong class="text-white">Tailwind CSS</strong> responsive design, GSAP animations, and advanced
				data visualization techniques. It is not a commercial product and does not generate revenue.
			</p>
		</section>

		<hr class="border-white/5" />

		<!-- Developer -->
		<section
			class="flex flex-col items-center sm:flex-row sm:justify-between sm:items-end gap-6 pt-2"
		>
			<div>
				<h2 class="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">Developer</h2>
				<p class="text-white font-medium">Built by {SITE.developer.name}</p>
				<p class="text-sm text-gray-400 mt-1">A showcase of full-stack web engineering.</p>
			</div>

			<div class="flex gap-4">
				<a
					href={SITE.developer.socials.github}
					target="_blank"
					rel="noopener noreferrer"
					class="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
					aria-label="GitHub"
				>
					<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"
						><path
							d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
						/></svg
					>
				</a>
			</div>
		</section>
	</div>
</div>
