import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { db } from "../../database/client.ts";
import { modalitySchema } from "../../database/schema.ts";

export const listAllModality: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/",
    {
      schema: {
        tags: ["Modality"],
        summary: "List all modalities",
        response: {
          200: z.object({
            modalities: z.array(
              z.object({
                id: z.uuidv7(),
                name: z.string(),
              }),
            ),
          }),
        },
      },
    },
    async (_request, reply) => {
      try {
        const list = await db
          .select({ id: modalitySchema.id, name: modalitySchema.name })
          .from(modalitySchema);

        return reply.status(200).send({ modalities: list });
      } catch (error) {
        console.log("🚀 ~ listAllModalityRoute ~ error:", error);
      }
    },
  );
};
