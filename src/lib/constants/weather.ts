/**
 * Weather Code Mapping — WMO Standard
 * Maps Open-Meteo weather codes to descriptions, emoji icons, and conditions
 */

import type { WeatherCodeMapping } from '$lib/types/weather';

export const WEATHER_CODES: Record<number, WeatherCodeMapping> = {
	0: { description: 'Clear Sky', icon: '☀️', condition: 'clear' },
	1: { description: 'Mainly Clear', icon: '🌤️', condition: 'clear' },
	2: { description: 'Partly Cloudy', icon: '⛅', condition: 'partly-cloudy' },
	3: { description: 'Overcast', icon: '☁️', condition: 'cloudy' },
	45: { description: 'Foggy', icon: '🌫️', condition: 'foggy' },
	48: { description: 'Rime Fog', icon: '🌫️', condition: 'foggy' },
	51: { description: 'Light Drizzle', icon: '🌦️', condition: 'drizzle' },
	53: { description: 'Moderate Drizzle', icon: '🌦️', condition: 'drizzle' },
	55: { description: 'Dense Drizzle', icon: '🌧️', condition: 'drizzle' },
	56: { description: 'Freezing Drizzle', icon: '🌧️', condition: 'drizzle' },
	57: { description: 'Heavy Freezing Drizzle', icon: '🌧️', condition: 'drizzle' },
	61: { description: 'Slight Rain', icon: '🌧️', condition: 'rain' },
	63: { description: 'Moderate Rain', icon: '🌧️', condition: 'rain' },
	65: { description: 'Heavy Rain', icon: '🌧️', condition: 'rain' },
	66: { description: 'Freezing Rain', icon: '🌧️', condition: 'rain' },
	67: { description: 'Heavy Freezing Rain', icon: '🌧️', condition: 'rain' },
	71: { description: 'Slight Snowfall', icon: '🌨️', condition: 'snow' },
	73: { description: 'Moderate Snowfall', icon: '🌨️', condition: 'snow' },
	75: { description: 'Heavy Snowfall', icon: '❄️', condition: 'snow' },
	77: { description: 'Snow Grains', icon: '❄️', condition: 'snow' },
	80: { description: 'Slight Rain Showers', icon: '🌦️', condition: 'rain' },
	81: { description: 'Moderate Rain Showers', icon: '🌧️', condition: 'rain' },
	82: { description: 'Violent Rain Showers', icon: '⛈️', condition: 'rain' },
	85: { description: 'Slight Snow Showers', icon: '🌨️', condition: 'snow' },
	86: { description: 'Heavy Snow Showers', icon: '❄️', condition: 'snow' },
	95: { description: 'Thunderstorm', icon: '⛈️', condition: 'thunderstorm' },
	96: { description: 'Thunderstorm with Hail', icon: '⛈️', condition: 'thunderstorm' },
	99: { description: 'Severe Thunderstorm', icon: '⛈️', condition: 'thunderstorm' }
};

/** Night icon overrides for clear/partly-cloudy conditions */
export const NIGHT_ICON_OVERRIDES: Record<number, string> = {
	0: '🌙',
	1: '🌙',
	2: '☁️'
};

/**
 * Get weather info from a WMO code
 */
export function getWeatherInfo(code: number, isDay: boolean = true): WeatherCodeMapping {
	const info = WEATHER_CODES[code] ?? {
		description: 'Unknown',
		icon: '🌡️',
		condition: 'clear' as const
	};

	if (!isDay && code in NIGHT_ICON_OVERRIDES) {
		return { ...info, icon: NIGHT_ICON_OVERRIDES[code] };
	}

	return info;
}

/**
 * Background gradient configs for each weather condition
 */
export const CONDITION_GRADIENTS: Record<string, { day: string; night: string }> = {
	clear: {
		day: 'from-sky-400 via-blue-500 to-blue-700',
		night: 'from-indigo-950 via-slate-900 to-slate-950'
	},
	'partly-cloudy': {
		day: 'from-blue-400 via-blue-500 to-slate-600',
		night: 'from-slate-800 via-indigo-900 to-slate-950'
	},
	cloudy: {
		day: 'from-slate-400 via-slate-500 to-slate-600',
		night: 'from-slate-800 via-slate-900 to-gray-950'
	},
	foggy: {
		day: 'from-gray-400 via-gray-500 to-slate-500',
		night: 'from-gray-800 via-gray-900 to-slate-950'
	},
	drizzle: {
		day: 'from-slate-500 via-blue-600 to-slate-700',
		night: 'from-slate-800 via-blue-950 to-slate-950'
	},
	rain: {
		day: 'from-slate-600 via-blue-700 to-indigo-800',
		night: 'from-slate-900 via-blue-950 to-indigo-950'
	},
	snow: {
		day: 'from-blue-200 via-slate-300 to-blue-400',
		night: 'from-slate-700 via-blue-900 to-slate-950'
	},
	thunderstorm: {
		day: 'from-gray-700 via-indigo-800 to-purple-900',
		night: 'from-gray-900 via-indigo-950 to-purple-950'
	}
};
