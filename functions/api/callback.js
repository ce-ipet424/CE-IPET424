const STATE_COOKIE = "decap_oauth_state";
const CLEAR_STATE_COOKIE = `${STATE_COOKIE}=; Path=/api; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;

function getCookie(request, name) {
    const cookies = request.headers.get("Cookie") || "";
    for (const part of cookies.split(";")) {
        const [key, ...value] = part.trim().split("=");
        if (key === name) return value.join("=");
    }
    return null;
}

// Convierte un valor en una cadena segura para insertar dentro de un <script>
function toScriptString(value) {
    return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

function escapeHtml(text) {
    return String(text).replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
}

function renderPage(status, content) {
    const message = `authorization:github:${status}:${JSON.stringify(content)}`;
    const text =
        status === "error"
            ? escapeHtml(content.error_description || "Error de autenticación.")
            : "Autenticación completada. Podés cerrar esta ventana.";
    return `<!doctype html>
<html lang="es">
<head><meta charset="UTF-8"><title>Autenticación</title></head>
<body>
<p style="font-family: sans-serif; padding: 2rem;">${text}</p>
<script>
    (function () {
        var message = ${toScriptString(message)};
        function receiveMessage(event) {
            if (!window.opener) return;
            window.opener.postMessage(message, event.origin);
            window.removeEventListener("message", receiveMessage, false);
        }
        window.addEventListener("message", receiveMessage, false);
        window.opener && window.opener.postMessage("authorizing:github", "*");
    })();
</script>
</body>
</html>`;
}

function htmlResponse(body, status) {
    return new Response(body, {
        status,
        headers: {
            "Content-Type": "text/html;charset=UTF-8",
            "Cache-Control": "no-store",
            "Set-Cookie": CLEAR_STATE_COOKIE,
        },
    });
}

export async function onRequest(context) {
    const { request, env } = context;

    try {
        const url = new URL(request.url);
        const code = url.searchParams.get("code");
        const returnedState = url.searchParams.get("state");
        const expectedState = getCookie(request, STATE_COOKIE);

        // Si falta el código o el state no coincide con la cookie, se rechaza
        if (!code || !returnedState || !expectedState || returnedState !== expectedState) {
            return htmlResponse(
                renderPage("error", {
                    error: "invalid_state",
                    error_description: "La sesión de autenticación no es válida. Volvé a intentar desde el panel.",
                }),
                403,
            );
        }

        const response = await fetch("https://github.com/login/oauth/access_token", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                "User-Agent": "ce-ipet424-decap-oauth",
            },
            body: JSON.stringify({
                client_id: env.GITHUB_CLIENT_ID,
                client_secret: env.GITHUB_CLIENT_SECRET,
                code,
            }),
        });

        const result = await response.json();

        if (result.error || !result.access_token) {
            return htmlResponse(
                renderPage("error", {
                    error: result.error || "token_error",
                    error_description: result.error_description || "No se pudo obtener el token.",
                }),
                401,
            );
        }

        return htmlResponse(renderPage("success", { token: result.access_token, provider: "github" }), 200);
    } catch (error) {
        console.error(error);
        return htmlResponse(
            renderPage("error", {
                error: "server_error",
                error_description: "Error interno durante la autenticación.",
            }),
            500,
        );
    }
}
