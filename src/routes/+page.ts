/**
 * +page.ts — Client-side universal load (ssr disabled)
 * Fetching happens in the browser → bypasses dev container network restrictions
 * MettoGeh — Engineered by codinggeh.com
 */

import type { PageLoad } from './$types';
import { fetchWeatherData } from '$lib/services/weather';
import { DEFAULT_CITIES } from '$lib/constants/site';
import type { Location } from '$lib/types/weather';

// Disable SSR: all fetching runs in the browser where Open-Meteo is reachable
export const ssr = false;

export const load: PageLoad = async ({ url }) => {
	const lat = url.searchParams.get('lat');
	const lon = url.searchParams.get('lon');
	const name = url.searchParams.get('name');
	const country = url.searchParams.get('country');
	const admin1 = url.searchParams.get('admin1');
	const timezone = url.searchParams.get('tz');

	let location: Location;

	if (lat && lon && name && country) {
		location = {
			name,
			country,
			admin1: admin1 ?? undefined,
			latitude: parseFloat(lat),
			longitude: parseFloat(lon),
			timezone: timezone ?? 'auto'
		};
	} else {
		location = { ...DEFAULT_CITIES[0] };
	}

	try {
		const weather = await fetchWeatherData(location);
		return { weather, error: null };
	} catch (err) {
		console.error('Failed to fetch weather:', err);
		return {
			weather: null,
			error: 'Unable to reach weather service. Check your connection.'
		};
	}
};
