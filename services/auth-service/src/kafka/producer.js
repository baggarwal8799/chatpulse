import dotenv from "dotenv";
dotenv.config();

import { Kafka } from "kafkajs";

export const initKafka = async () => {
  const kafka = new Kafka({
    clientId: "auth-service",
    brokers: [process.env.KAFKA_BROKER],
  });

  const producer = kafka.producer();
  await producer.connect();
  console.log("✅ Auth Service connected to Kafka");
  await producer.disconnect();
};

