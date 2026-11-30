import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { createTeam } from "./create.ts";
import { registerTeamPlayers } from "./register-players.ts";
import { listAllTeam } from "./list-all.ts";
import { listAllPlayersOfTeam } from "./list-all-players.ts";
import { appeal } from "./appeal.ts";

export const teamRoutes: FastifyPluginAsyncZod = async (server) => {
  server.register(createTeam);
  server.register(listAllTeam);

  server.register(registerTeamPlayers);
  server.register(listAllPlayersOfTeam);
  server.register(appeal);
};
