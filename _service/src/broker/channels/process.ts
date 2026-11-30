import { broker } from "../broker.ts";

export const processQueue = await broker.createChannel();

await processQueue.assertQueue("recursos");
