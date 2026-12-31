import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  ANALYTICS_ID: { static: true, schema: (value) => value ?? '' }
});
