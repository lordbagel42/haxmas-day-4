import { Hono } from "hono";
import { Links } from "./db/links";
import { Token } from "./db/token";

const app = new Hono();

app.get("/", (c) => {
	return c.text("beans");
});

app.post("/ping", (c) => {
	return c.json({ pong: true });
});

app.post("/create", async (c) => {
	const { url, slug, token } = await c.req.json();
	if (!Token.checkAdmin(token)) {
		return c.json({ error: "Unauthorized" }, 401);
	}
	const link = await Links.createLink(url, slug);
	return c.json(link);
});

app.get("/link/:slug", async (c) => {
	const { slug } = c.req.param();
	const link = await Links.getLinkBySlug(slug);
	if (!link || link.length === 0) {
		return c.json({ error: "Link not found" }, 404);
	}
	return c.json(link[0]);
});

app.put("/link/:id", async (c) => {
	const { id } = c.req.param();
	const { url, slug, token } = await c.req.json();
	if (!Token.checkAdmin(token)) {
		return c.json({ error: "Unauthorized" }, 401);
	}
	await Links.updateLink(Number(id), url, slug);
	return c.json({ success: true });
});

app.delete("/link/:id", async (c) => {
	const { id } = c.req.param();
	const { token } = await c.req.json();
	if (!Token.checkAdmin(token)) {
		return c.json({ error: "Unauthorized" }, 401);
	}
	await Links.deleteLink(Number(id));
	return c.json({ success: true });
});

app.get("/r/:slug", async (c) => {
	const { slug } = c.req.param();
	const link = await Links.getLinkBySlug(slug);
	if (!link || link.length === 0) {
		return c.json({ error: "Link not found" }, 404);
	}
	return c.redirect(link[0].url, 302);
});

const port = Number(process.env.PORT) || 3000;

export default {
	port,
	fetch: app.fetch,
};
