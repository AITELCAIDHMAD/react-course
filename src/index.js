export default {
    async fetch(request) {
        const url = new URL(request.url);

        if (url.pathname === "/health") {
            return new Response("OK");
        }

        if (url.pathname === "/json") {
            return Response.json({ status: "success" });
        }

        return new Response("Not Found", { status: 404 });
    }
};
