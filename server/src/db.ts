import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";

// Load .env file if it exists
dotenv.config({ path: path.join(__dirname, "../../.env") });

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Enable SSL for remote databases (Neon, RDS, etc); not needed for local socket connections
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : undefined,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  allowExitOnIdle: false,
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err);
});
