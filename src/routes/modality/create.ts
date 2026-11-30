import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { eq } from "drizzle-orm";
import { modalitySchema } from "../../database/schema.ts";
import { db } from "../../database/client.ts";
import { RecordDuplicateOnDatabaseError } from "../errors/record-duplicate-on-database.ts";

export const createModality: FastifyPluginAsyncZod = async (server) => {
  server.post(
    "/",
    {
      schema: {
        tags: ["Modality"],
        summary: "Create a sporting modality",
        body: z.object({
          name: z
            .string({ error: "Nome é obrigatório." })
            .transform((value) => value.toUpperCase()),
          maxPlayers: z.coerce
            .number({ error: "Número máximo de atletas não informado." })
            .min(8, { error: "Número mínimo de atletas não permitido." }),
        }),
        response: {
          201: z.undefined(),
          409: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { name, maxPlayers } = request.body;

      try {
        const alreadyExistsModality = await db
          .select({ name: modalitySchema.name })
          .from(modalitySchema)
          .where(eq(modalitySchema.name, name));

        if (alreadyExistsModality.length > 0) {
          return reply
            .status(409)
            .send({ message: "Essa modalidade já existe." });
        }

        await db.insert(modalitySchema).values({ name, maxPlayers });

        return reply.status(201).send();
      } catch (error) {
        const dupError = RecordDuplicateOnDatabaseError.detect(
          error,
          "Essa modalidade já existe.",
        );
        if (dupError) {
          return reply.status(409).send({ message: dupError.message });
        }
        throw error;
      }
    },
  );
};
