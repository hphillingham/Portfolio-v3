import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
	GITHUB_API_TOKEN: { static: true },
	EMAIL_ADDRESS: { static: true },
});
