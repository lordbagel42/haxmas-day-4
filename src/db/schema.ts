import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { relations, sql } from "drizzle-orm";

export const links = sqliteTable("links", {
	id: integer("id").primaryKey({ autoIncrement: true }),
	url: text("url").notNull(),
	slug: text("slug").notNull().unique(),
	createdAt: integer("created_at", { mode: "timestamp_ms" })
		.notNull()
		.default(sql`(unixepoch() * 1000)`),
});
