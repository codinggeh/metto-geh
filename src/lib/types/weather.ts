/**
 * Open-Meteo API TypeScript Interfaces
 * MettoGeh — Engineered by codinggeh.com
 */

// ─── Open-Meteo Forecast Response ────────────────────────────
export interface OpenMeteoForecastResponse {
	latitude: number;
	longitude: number;
	generationtime_ms: number;
	utc_offset_seconds: number;
	timezone: string;
	timezone_abbreviation: string;
	elevation: number;
	current_units: CurrentUnits;
	current: CurrentWeather;
	hourly_units: HourlyUnits;
	hourly: HourlyWeather;
	daily_units: DailyUnits;
	daily: DailyWeather;
}

export interface CurrentUnits {
	time: string;
	interval: string;
	temperature_2m: string;
	relative_humidity_2m: string;
	apparent_temperature: string;
	is_day: string;
	precipitation: string;
	weather_code: string;
	wind_speed_10m: string;
	wind_direction_10m: string;
	uv_index: string;
}

export interface CurrentWeather {
	time: string;
	interval: number;
	temperature_2m: number;
	relative_humidity_2m: number;
	apparent_temperature: number;
	is_day: number;
	precipitation: number;
	weather_code: number;
	wind_speed_10m: number;
	wind_direction_10m: number;
	uv_index: number;
}

export interface HourlyUnits {
	time: string;
	temperature_2m: string;
	weather_code: string;
	precipitation_probability: string;
}

export interface HourlyWeather {
	time: string[];
	temperature_2m: number[];
	weather_code: number[];
	precipitation_probability: number[];
}

export interface DailyUnits {
	time: string;
	weather_code: string;
	temperature_2m_max: string;
	temperature_2m_min: string;
	precipitation_sum: string;
	precipitation_probability_max: string;
	sunrise: string;
	sunset: string;
}

export interface DailyWeather {
	time: string[];
	weather_code: number[];
	temperature_2m_max: number[];
	temperature_2m_min: number[];
	precipitation_sum: number[];
	precipitation_probability_max: number[];
	sunrise: string[];
	sunset: string[];
}

// ─── Geocoding API Response ──────────────────────────────────
export interface GeocodingResponse {
	results?: GeocodingResult[];
	generationtime_ms: number;
}

export interface GeocodingResult {
	id: number;
	name: string;
	latitude: number;
	longitude: number;
	elevation?: number;
	feature_code: string;
	country_code: string;
	admin1_id?: number;
	admin2_id?: number;
	timezone: string;
	population?: number;
	country_id?: number;
	country: string;
	admin1?: string;
	admin2?: string;
}

// ─── App-Level Processed Types ───────────────────────────────
export interface Location {
	name: string;
	country: string;
	admin1?: string;
	latitude: number;
	longitude: number;
	timezone: string;
}

export interface ProcessedWeatherData {
	location: Location;
	current: {
		temperature: number;
		feelsLike: number;
		humidity: number;
		windSpeed: number;
		windDirection: number;
		precipitation: number;
		weatherCode: number;
		isDay: boolean;
		uvIndex: number;
		description: string;
		icon: string;
	};
	hourly: ProcessedHourlyItem[];
	daily: ProcessedDailyItem[];
	sunrise: string;
	sunset: string;
}

export interface ProcessedHourlyItem {
	time: string;
	hour: string;
	temperature: number;
	weatherCode: number;
	precipitationProbability: number;
	icon: string;
	description: string;
}

export interface ProcessedDailyItem {
	time: string;
	dayName: string;
	dateShort: string;
	tempMax: number;
	tempMin: number;
	weatherCode: number;
	precipitationSum: number;
	precipitationProbability: number;
	icon: string;
	description: string;
}

// ─── Weather Condition Mapping ───────────────────────────────
export type WeatherCondition =
	| 'clear'
	| 'partly-cloudy'
	| 'cloudy'
	| 'foggy'
	| 'drizzle'
	| 'rain'
	| 'snow'
	| 'thunderstorm';

export interface WeatherCodeMapping {
	description: string;
	icon: string;
	condition: WeatherCondition;
}
