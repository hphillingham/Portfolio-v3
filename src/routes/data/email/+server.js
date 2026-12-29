import { EMAIL_ADDRESS } from "$app/env/private";

export async function GET() {
	return Response.json({
		email: EMAIL_ADDRESS,
	});
}
