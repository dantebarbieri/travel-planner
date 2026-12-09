import { defineEnvVars } from '@sveltejs/kit/env';

const optional = { schema: (value: string | undefined) => value };

export const variables = defineEnvVars({
	AERODATABOX_API_KEY: optional,
	AERODATABOX_HOST: optional,
	DATABASE_PATH: optional,
	FOURSQUARE_API_KEY: optional,
	GEOAPIFY_API_KEY: optional,
	GOOGLE_PLACES_API_KEY: optional,
	TIMEZONEDB_API_KEY: optional,
	RATE_LIMIT_WINDOW_MS: optional,
	RATE_LIMIT_MAX_WEATHER: optional,
	RATE_LIMIT_MAX_FLIGHTS: optional,
	RATE_LIMIT_MAX_ROUTING: optional,
	RATE_LIMIT_MAX_GEOCODING: optional,
	RATE_LIMIT_MAX_CITIES: optional,
	RATE_LIMIT_MAX_PLACES: optional,
	TRUST_PROXY: optional
});
