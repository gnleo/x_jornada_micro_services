import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../../database/client.ts";
import { appealSchema } from "../../database/schema.ts";
import z from "zod";
// import { dispatchAppealCreated } from "../../broker/messages/message-broker.ts";

export const appeal: FastifyPluginAsyncZod = async (server) => {
  server.post("/:id/appeal", {}, async (request, reply) => {});
};
