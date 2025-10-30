import pkg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pkg;

export const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
});

export const initDB = async () => {
  try {
    await pool.connect();
    console.log("✅ Connected to PostgreSQL (Auth Service)");
  } catch (error) {
    console.error("❌ Error connecting to PostgreSQL:", error);
  }
};
