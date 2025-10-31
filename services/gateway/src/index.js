import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { verifyToken } from "./middleware/auth.js";
import { initDB } from "./config/db.js";
import { initRedis } from "./config/redis.js";
import healthRouter from "./routes/health.js";
import { connectProducer, sendMessage } from "./kafka/producer.js";
import axios from "axios";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use("/health", healthRouter);

app.listen(PORT, async () => {
  console.log(`🚀 Gateway running on port ${PORT}`);
  await initDB();
  await initRedis();
  await connectProducer();
});

app.post("/register", async (req, res) => {
  try {
    const userData = req.body;
    console.log("📤 Sending user registration event:", userData);
    await sendMessage("user-registration", userData);

    res.json({ status: "success", message: "User registration event sent!" });
  } catch (error) {
    console.error(
      "❌ Error occurred while sending user registration event:",
      error
    );
    res.json({
      code: 500,
      status: "error",
      message: "Failed to send user registration event",
    });
  }
});


app.post("/login", async (req, res) => {
  try {
    const response = await axios.post(`http://localhost:8001/auth/login`, req.body);
    console.log("✅ Login successful through gateway");
    res.status(response.status).json(response.data);
  } catch (error) {
    console.error("❌ Login failed through gateway:", error.message);
    res
      .status(error.response?.status || 500)
      .json(error.response?.data || { message: "Auth service error" });
  }
});

app.get("/protected", verifyToken, (req, res) => {
  res.json({
    message: "✅ Protected route accessed successfully",
    user: req.user,
  });
});
