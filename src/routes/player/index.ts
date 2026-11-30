import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { createPlayer } from "./create.ts";
import { listPlayer } from "./list-player.ts";

export const playerRoutes: FastifyPluginAsyncZod = async (server) => {
  server.register(createPlayer);
  server.register(listPlayer);
};
