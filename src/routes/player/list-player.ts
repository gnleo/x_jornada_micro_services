import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { db } from "../../database/client.ts";
import { playerSchema } from "../../database/schema.ts";
import { PlayerNotFoundError } from "../errors/player-not-found.ts";
import { eq } from "drizzle-orm";

export const listPlayer: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/:id",
    {
      schema: {
        tags: ["Player"],
        summary: "List a specific player.",
        params: z.object({
          id: z.string(),
        }),
        response: {
          200: z.object({
            name: z.string(),
            cpf: z.string(),
            rg: z.string().nullable().optional(),
            birthDate: z.coerce.date().nullable().optional(),
            avatar: z.string().nullable().optional(),
          }),
          404: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      try {
        const [playerDb] = await db
          .select()
          .from(playerSchema)
          .where(eq(playerSchema.id, id));

        if (!playerDb) {
          throw new PlayerNotFoundError("Jogador não encontrado.");
        }

        const player = {
          ...playerDb,
          avatar:
            playerDb.avatar &&
            `${process.env.HTTP_URL_FILE}/${playerDb.avatar}`,
        };

        return reply.status(200).send(player);
      } catch (error) {
        if (error instanceof PlayerNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }
        throw error;
      }
    },
  );
};
