import dotenv from "dotenv";
dotenv.config();

import { Kafka } from "kafkajs";
import { pool } from "../config/db.js";
import bcrypt from "bcrypt";

const kafka = new Kafka({
  clientId: "auth-service",
  brokers: [process.env.KAFKA_BROKER],
});

const consumer = kafka.consumer({ groupId: "auth-group" });

export const startConsumer = async () => {
  await consumer.connect();
  console.log("✅ Auth Service Kafka Consumer connected");

  await consumer.subscribe({ topic: "user-registration", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const user = JSON.parse(message.value.toString());
      console.log("📥 Received user registration event:", user);

      const { first_name, last_name, email, password } = user;
      const password_hash = await bcrypt.hash(password, 10);

      try {
        await pool.query(
          `INSERT INTO users (first_name, last_name, email, password_hash)
           VALUES ($1, $2, $3, $4)`,
          [first_name, last_name, email, password_hash]
        );
        console.log("✅ User saved to database");
      } catch (err) {
        console.error("❌ DB insert failed:", err.message);
      }
    },
  });
};
