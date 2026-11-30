import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { listAllModality } from "./list-all.ts";
import { createModality } from "./create.ts";

export const modalityRoutes: FastifyPluginAsyncZod = async (server) => {
  server.register(createModality);
  server.register(listAllModality);
};
