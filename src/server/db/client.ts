import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "../env";
import * as schema from "./schema";

const shared = globalThis as typeof globalThis & { databasePool?: Pool };

function createPool() {
  const created = new Pool({ connectionString: env.DATABASE_URL });
  created.on("error", (error) => console.error("Koneksi database terputus:", error.message));
  return created;
}

export const pool = shared.databasePool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  shared.databasePool = pool;
}

export const db = drizzle(pool, { schema });
