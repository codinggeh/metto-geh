/**
 * Weather Stores — Client state management
 * MettoGeh — Engineered by codinggeh.com
 */

import { writable, derived } from 'svelte/store';
import { tweened } from 'svelte/motion';
import { cubicOut } from 'svelte/easing';
import type { Location, ProcessedWeatherData } from '$lib/types/weather';
import { getWeatherInfo, CONDITION_GRADIENTS } from '$lib/constants/weather';

// ─── Location Store ──────────────────────────────────────────
export const selectedLocation = writable<Location | null>(null);

// ─── Weather Data Store ──────────────────────────────────────
export const weatherData = writable<ProcessedWeatherData | null>(null);

// ─── Loading + Error States ──────────────────────────────────
export const isLoading = writable<boolean>(false);
export const weatherError = writable<string | null>(null);

// ─── Tweened Temperature (fluid number morphing) ─────────────
export const tweenedTemp = tweened(0, {
	duration: 800,
	easing: cubicOut
});

export const tweenedFeelsLike = tweened(0, {
	duration: 800,
	easing: cubicOut
});

export const tweenedHumidity = tweened(0, {
	duration: 600,
	easing: cubicOut
});

export const tweenedWind = tweened(0, {
	duration: 600,
	easing: cubicOut
});

export const tweenedUV = tweened(0, {
	duration: 600,
	easing: cubicOut
});

// ─── Derived: Background Gradient ────────────────────────────
export const backgroundGradient = derived(weatherData, ($data) => {
	if (!$data) return 'from-indigo-950 via-slate-900 to-slate-950';

	const info = getWeatherInfo($data.current.weatherCode, $data.current.isDay);
	const gradients = CONDITION_GRADIENTS[info.condition] ?? CONDITION_GRADIENTS['clear'];
	return $data.current.isDay ? gradients.day : gradients.night;
});

// ─── Derived: Weather Condition ──────────────────────────────
export const currentCondition = derived(weatherData, ($data) => {
	if (!$data) return 'clear';
	return getWeatherInfo($data.current.weatherCode, $data.current.isDay).condition;
});

// ─── Derived: Is Night ───────────────────────────────────────
export const isNight = derived(weatherData, ($data) => {
	return $data ? !$data.current.isDay : true;
});

/**
 * Sync tweened stores when weather data changes
 */
export function syncTweenedValues(data: ProcessedWeatherData): void {
	tweenedTemp.set(data.current.temperature);
	tweenedFeelsLike.set(data.current.feelsLike);
	tweenedHumidity.set(data.current.humidity);
	tweenedWind.set(data.current.windSpeed);
	tweenedUV.set(data.current.uvIndex);
}
