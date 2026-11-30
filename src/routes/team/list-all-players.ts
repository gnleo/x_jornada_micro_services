import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { db } from "../../database/client.ts";
import { eq } from "drizzle-orm";
import { playerSchema, teamPlayerSchema } from "../../database/schema.ts";

export const listAllPlayersOfTeam: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/:id/players",
    {
      schema: {
        tags: ["Team"],
        summary: "List all players of a team",
        params: z.object({
          id: z.string(),
        }),
        response: {
          200: z.array(
            z.object({
              playerId: z.string(),
              name: z.string(),
            }),
          ),
          // 200: z.undefined(),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      try {
        const players = await db
          .select({
            playerId: playerSchema.id,
            name: playerSchema.name,
          })
          .from(playerSchema)
          .innerJoin(
            teamPlayerSchema,
            eq(playerSchema.id, teamPlayerSchema.playerId),
          )
          .where(eq(teamPlayerSchema.teamId, id));

        return reply.status(200).send(players);
      } catch (error) {
        console.error("🚀 ~ listAllPlayersOfTeamRoute ~ error:", error);
      }
    },
  );
};
