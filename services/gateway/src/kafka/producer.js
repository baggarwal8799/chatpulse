import dotenv from "dotenv";
dotenv.config();

import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "gateway",
  brokers: [process.env.KAFKA_BROKER],
});

const producer = kafka.producer();

export const connectProducer = async () => {
  await producer.connect();
  console.log("✅ Gateway Kafka Producer connected");
};

export const sendMessage = async (topic, message) => {
  await producer.send({
    topic,
    messages: [{ value: JSON.stringify(message) }],
  });
  console.log(`📤 Message sent to topic "${topic}"`);
};

export default producer;
