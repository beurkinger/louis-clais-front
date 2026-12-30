import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	SANITY_PROJECT_ID: { static: true }
});
