import pkg from "pg";
const { Client } = pkg;

export const initDB = async () => {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
  await client.connect();
  console.log("✅ Connected to PostgreSQL");
  await client.end();
};
