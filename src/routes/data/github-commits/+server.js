import { Octokit } from "octokit";
import { GITHUB_API_TOKEN } from "$app/env/private";

export async function GET({ url }) {
	const octokit = new Octokit({
		auth: GITHUB_API_TOKEN,
	});

	const response = await octokit.request(
		"GET /repos/{username}/{repo}/commits",
		{
			username: "hphillingham",
			repo: url.searchParams.get("repo"),
			sha: url.searchParams.get("branch"),
			per_page: 10,
			headers: {
				"X-GitHub-Api-Version": "2022-11-28",
				Accept: "application/vnd.github+json",
			},
		},
	);

	return Response.json({ commits: response.data });
}
