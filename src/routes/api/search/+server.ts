/**
 * /api/search — City geocoding API endpoint
 * MettoGeh — Engineered by codinggeh.com
 */

import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { searchCities } from '$lib/services/weather';

export const GET: RequestHandler = async ({ url }) => {
	const query = url.searchParams.get('q');

	if (!query || query.length < 2) {
		return json([]);
	}

	try {
		const results = await searchCities(query);
		return json(results);
	} catch (err) {
		console.error('Geocoding search failed:', err);
		return json([], { status: 500 });
	}
};
