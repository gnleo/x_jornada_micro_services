import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../../database/client.ts";
import { teamSchema } from "../../database/schema.ts";
import z from "zod";
// import { redis } from "../../redis/index.ts";

export const listAllTeam: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/",
    {
      schema: {
        tags: ["Team"],
        summary: "List all teams",
        response: {
          200: z.object({
            teams: z.array(
              z.object({
                teamId: z.string(),
                name: z.string(),
                class: z.string(),
              }),
            ),
          }),
        },
      },
    },
    async (_request, reply) => {
      try {
        const _teams = await db
          .select({
            teamId: teamSchema.id,
            name: teamSchema.name,
            class: teamSchema.class,
          })
          .from(teamSchema);

        const teams = _teams.map((team) => {
          return { ...team, class: team.class ?? "NÃO INFORMADO" };
        });

        return reply.status(200).send({ teams });
      } catch (error) {
        console.log("🚀 ~ listAllTeamRoute ~ error:", error);
      }
    },
  );
};
