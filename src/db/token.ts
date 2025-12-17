import { db } from ".";
import { links } from "./schema";
import { eq, desc } from "drizzle-orm";

// right now, tokens are just hardcoded in .env and there's no token management
export class Token {
	static async checkAdmin(tokenId: number) {
		if (Number(process.env.ADMIN_TOKEN_ID) !== tokenId) {
			return false;
		}
	}
}
