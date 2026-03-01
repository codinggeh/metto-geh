/**
 * MettoGeh Site Constants & SEO Payload
 * Engineered by codinggeh.com
 */

export const SITE = {
	ui: {
		title: 'MettoGeh',
		searchPlaceholder: 'Search city (e.g., Tokyo, London)...',
		widgets: {
			hourly: 'Hourly Forecast',
			daily: '7-Day Outlook',
			details: 'Atmospheric Conditions',
			wind: 'Wind Speed',
			humidity: 'Humidity',
			uv: 'UV Index'
		}
	},
	developer: {
		credit: 'Cinematic Weather Engineered by',
		name: 'codinggeh.com',
		seoKeywords:
			'SvelteKit Weather App, Open-Meteo API Integration, Creative Web Design, codinggeh.com',
		socials: {
			github: 'https://github.com/codinggeh/metto-geh'
		}
	},
	meta: {
		title: 'MettoGeh | Cinematic Weather by codinggeh.com',
		description:
			'A cinematic weather application built with SvelteKit and Open-Meteo. A premium technical showcase engineered by codinggeh.com.'
	}
} as const;

/** Default cities for quick selection */
export const DEFAULT_CITIES = [
	{
		name: 'Jakarta',
		country: 'Indonesia',
		admin1: 'Jakarta',
		latitude: -6.2088,
		longitude: 106.8456,
		timezone: 'Asia/Jakarta'
	},
	{
		name: 'Tokyo',
		country: 'Japan',
		admin1: 'Tokyo',
		latitude: 35.6762,
		longitude: 139.6503,
		timezone: 'Asia/Tokyo'
	},
	{
		name: 'New York',
		country: 'United States',
		admin1: 'New York',
		latitude: 40.7128,
		longitude: -74.006,
		timezone: 'America/New_York'
	},
	{
		name: 'London',
		country: 'United Kingdom',
		admin1: 'England',
		latitude: 51.5074,
		longitude: -0.1278,
		timezone: 'Europe/London'
	},
	{
		name: 'Sydney',
		country: 'Australia',
		admin1: 'New South Wales',
		latitude: -33.8688,
		longitude: 151.2093,
		timezone: 'Australia/Sydney'
	},
	{
		name: 'Paris',
		country: 'France',
		admin1: 'Île-de-France',
		latitude: 48.8566,
		longitude: 2.3522,
		timezone: 'Europe/Paris'
	}
] as const;

/** JSON-LD Structured Data */
export const JSON_LD_WEB_APPLICATION = {
	'@context': 'https://schema.org',
	'@type': 'WebApplication',
	name: 'MettoGeh',
	url: 'https://mettogeh.codinggeh.com',
	description: SITE.meta.description,
	applicationCategory: 'WeatherApplication',
	operatingSystem: 'Web',
	author: {
		'@type': 'Person',
		name: 'codinggeh.com',
		url: 'https://codinggeh.com',
		sameAs: [SITE.developer.socials.github]
	},
	creator: {
		'@type': 'Person',
		name: 'codinggeh.com',
		url: 'https://codinggeh.com'
	},
	publisher: {
		'@type': 'Person',
		name: 'codinggeh.com',
		url: 'https://codinggeh.com'
	},
	offers: {
		'@type': 'Offer',
		price: '0',
		priceCurrency: 'USD'
	}
};

export const JSON_LD_WEBSITE = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	name: 'MettoGeh',
	url: 'https://mettogeh.codinggeh.com',
	description: SITE.meta.description,
	author: {
		'@type': 'Person',
		name: 'codinggeh.com',
		url: 'https://codinggeh.com',
		sameAs: [SITE.developer.socials.github]
	}
};
