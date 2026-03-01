/**
 * Open-Meteo Weather Service — Server-side
 * MettoGeh — Engineered by codinggeh.com
 * No API key required!
 */

import type {
	OpenMeteoForecastResponse,
	GeocodingResponse,
	ProcessedWeatherData,
	ProcessedHourlyItem,
	ProcessedDailyItem,
	Location
} from '$lib/types/weather';
import { getWeatherInfo } from '$lib/constants/weather';

const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_BASE = 'https://geocoding-api.open-meteo.com/v1/search';

/**
 * Fetch weather data for a given location
 */
export async function fetchWeatherData(location: Location): Promise<ProcessedWeatherData> {
	const params = new URLSearchParams({
		latitude: location.latitude.toString(),
		longitude: location.longitude.toString(),
		current: [
			'temperature_2m',
			'relative_humidity_2m',
			'apparent_temperature',
			'is_day',
			'precipitation',
			'weather_code',
			'wind_speed_10m',
			'wind_direction_10m',
			'uv_index'
		].join(','),
		hourly: ['temperature_2m', 'weather_code', 'precipitation_probability'].join(','),
		daily: [
			'weather_code',
			'temperature_2m_max',
			'temperature_2m_min',
			'precipitation_sum',
			'precipitation_probability_max',
			'sunrise',
			'sunset'
		].join(','),
		timezone: location.timezone || 'auto',
		forecast_days: '7'
	});

	const response = await fetch(`${FORECAST_BASE}?${params}`);

	if (!response.ok) {
		throw new Error(`Open-Meteo API error: ${response.status} ${response.statusText}`);
	}

	const data: OpenMeteoForecastResponse = await response.json();
	return processWeatherData(data, location);
}

/**
 * Search for cities using the Open-Meteo Geocoding API
 */
export async function searchCities(query: string): Promise<Location[]> {
	const params = new URLSearchParams({
		name: query,
		count: '8',
		language: 'en',
		format: 'json'
	});

	const response = await fetch(`${GEOCODING_BASE}?${params}`);

	if (!response.ok) {
		throw new Error(`Geocoding API error: ${response.status}`);
	}

	const data: GeocodingResponse = await response.json();

	if (!data.results?.length) return [];

	return data.results.map((r) => ({
		name: r.name,
		country: r.country,
		admin1: r.admin1,
		latitude: r.latitude,
		longitude: r.longitude,
		timezone: r.timezone
	}));
}

/**
 * Process raw Open-Meteo data into app-friendly format
 */
function processWeatherData(
	data: OpenMeteoForecastResponse,
	location: Location
): ProcessedWeatherData {
	const isDay = data.current.is_day === 1;
	const currentInfo = getWeatherInfo(data.current.weather_code, isDay);

	// Process hourly — next 24 hours from current time
	const now = new Date(data.current.time);
	const currentHourIndex = data.hourly.time.findIndex((t) => new Date(t) >= now);
	const startIndex = Math.max(0, currentHourIndex);
	const hourly: ProcessedHourlyItem[] = [];

	for (let i = startIndex; i < Math.min(startIndex + 24, data.hourly.time.length); i++) {
		const time = new Date(data.hourly.time[i]);
		const hour = time.getHours();
		const hourIsDay = hour >= 6 && hour < 18;
		const info = getWeatherInfo(data.hourly.weather_code[i], hourIsDay);

		hourly.push({
			time: data.hourly.time[i],
			hour: i === startIndex ? 'Now' : formatHour(time),
			temperature: Math.round(data.hourly.temperature_2m[i]),
			weatherCode: data.hourly.weather_code[i],
			precipitationProbability: data.hourly.precipitation_probability[i],
			icon: info.icon,
			description: info.description
		});
	}

	// Process daily
	const daily: ProcessedDailyItem[] = data.daily.time.map((t, i) => {
		const date = new Date(t + 'T12:00:00');
		const info = getWeatherInfo(data.daily.weather_code[i], true);
		return {
			time: t,
			dayName: i === 0 ? 'Today' : formatDayName(date),
			dateShort: formatDateShort(date),
			tempMax: Math.round(data.daily.temperature_2m_max[i]),
			tempMin: Math.round(data.daily.temperature_2m_min[i]),
			weatherCode: data.daily.weather_code[i],
			precipitationSum: data.daily.precipitation_sum[i],
			precipitationProbability: data.daily.precipitation_probability_max[i],
			icon: info.icon,
			description: info.description
		};
	});

	return {
		location,
		current: {
			temperature: Math.round(data.current.temperature_2m),
			feelsLike: Math.round(data.current.apparent_temperature),
			humidity: data.current.relative_humidity_2m,
			windSpeed: Math.round(data.current.wind_speed_10m),
			windDirection: data.current.wind_direction_10m,
			precipitation: data.current.precipitation,
			weatherCode: data.current.weather_code,
			isDay,
			uvIndex: Math.round(data.current.uv_index * 10) / 10,
			description: currentInfo.description,
			icon: currentInfo.icon
		},
		hourly,
		daily,
		sunrise: formatTime(data.daily.sunrise[0]),
		sunset: formatTime(data.daily.sunset[0])
	};
}

// ─── Helpers ─────────────────────────────────────────────────

function formatHour(date: Date): string {
	return date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
}

function formatDayName(date: Date): string {
	return date.toLocaleDateString('en-US', { weekday: 'short' });
}

function formatDateShort(date: Date): string {
	return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatTime(isoString: string): string {
	const date = new Date(isoString);
	return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}
