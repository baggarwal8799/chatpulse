import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { initDB } from "./config/db.js";
import { startConsumer } from "./kafka/consumer.js";
import router from "./routes/auth.js";

const app = express();
const PORT = process.env.PORT || 8001;

app.use(express.json());
app.use("/auth", router);

app.listen(PORT, async () => {
  console.log(`🚀 Auth Service running on port ${PORT}`);
  await initDB();
  // await startConsumer();
});
