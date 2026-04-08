import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";

// This creates the local SQLite file in your root folder
const sqlite = new Database("sqlite.db");

export const db = drizzle(sqlite, { schema });
