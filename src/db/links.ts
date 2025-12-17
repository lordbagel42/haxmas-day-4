import { db } from ".";
import { links } from "./schema";
import { eq, desc } from "drizzle-orm";

export class Links {
	static async createLink(url: string, slug: string) {
		return await db.insert(links).values({ url, slug }).returning();
	}
	static async getLinkBySlug(slug: string) {
		return await db.select().from(links).where(eq(links.slug, slug)).limit(1);
	}

	static async updateLink(id: number, url: string, slug: string) {
		return await db.update(links).set({ url, slug }).where(eq(links.id, id));
	}

	static async deleteLink(id: number) {
		return await db.delete(links).where(eq(links.id, id));
	}
}
