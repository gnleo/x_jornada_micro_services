import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { db } from "../../database/client.ts";
import { teamPlayerSchema } from "../../database/schema.ts";

export const registerTeamPlayers: FastifyPluginAsyncZod = async (server) => {
  server.post(
    "/:id/players",
    {
      schema: {
        tags: ["Team"],
        summary: "Register team players.",
        params: z.object({
          id: z.string(),
        }),
        body: z.object({
          players: z.array(
            z.object({
              id: z.string(),
            }),
          ),
        }),
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const { players } = request.body;

      const data = players.map((player) => ({
        teamId: id,
        playerId: player.id,
      }));

      await db.insert(teamPlayerSchema).values(data);

      return reply.status(201).send();
    },
  );
};
