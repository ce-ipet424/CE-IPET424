const STATE_COOKIE = "decap_oauth_state";

export async function onRequest(context) {
    const { request, env } = context;

    try {
        const url = new URL(request.url);
        const state = crypto.randomUUID();

        const authUrl = new URL("https://github.com/login/oauth/authorize");
        authUrl.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
        authUrl.searchParams.set("redirect_uri", `${url.origin}/api/callback`);
        authUrl.searchParams.set("scope", "repo user");
        authUrl.searchParams.set("state", state);

        return new Response(null, {
            status: 302,
            headers: {
                Location: authUrl.href,
                "Set-Cookie": `${STATE_COOKIE}=${state}; Path=/api; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
                "Cache-Control": "no-store",
            },
        });
    } catch (error) {
        console.error(error);
        return new Response("No se pudo iniciar la autenticación.", { status: 500 });
    }
}
