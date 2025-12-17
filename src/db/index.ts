import "dotenv/config";
import { drizzle } from "drizzle-orm/bun-sqlite";
import minimist from "minimist";

const { exec } = require("child_process");

exec("bunx drizzle-kit push", (error, stdout, stderr) => {
	if (error) {
		console.log("Error:", error.message);
	}
});

const argv = minimist(process.argv.slice(2));

const SQLITE_PATH = argv["sqlite-path"] ?? process.env.DB_FILE_NAME;

export const db = drizzle(SQLITE_PATH!);
