import amqp from "amqplib";

const brokerUrl = "amqp://localhost:5672";
export const broker = await amqp.connect(brokerUrl);
