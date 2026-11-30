import amqp from "amqplib";
import { env } from "../env.ts";

const brokerUrl = env.BROKER_URL;
export const broker = await amqp.connect(brokerUrl);
