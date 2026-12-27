export default {
    async fetch(request, env, ctx) {

        const accept = request.headers.get("Accept") || "";

        // Log actual page visits, not images or scripts.
        if (
            request.method === "GET" &&
            accept.includes("text/html")
        ) {
            const ip = request.headers.get("CF-Connecting-IP");

            if (ip) {
                ctx.waitUntil(
                    env.DB.prepare(
                        "INSERT INTO visits (ip) VALUES (?)"
                    ).bind(ip).run()
                );
            }
        }

        return env.ASSETS.fetch(request);
    }
};
