import fastifySwagger from "@fastify/swagger";
import fastify, { FastifyReply, FastifyRequest } from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import scalarAPIReference from "@scalar/fastify-api-reference";
import { env } from "./env.ts";
import { modalityRoutes } from "./routes/modality/index.ts";
import { playerRoutes } from "./routes/player/index.ts";
import { teamRoutes } from "./routes/team/index.ts";

const server = fastify({}).withTypeProvider<ZodTypeProvider>();

if (env.NODE_ENV === "development") {
  server.register(fastifySwagger, {
    openapi: {
      info: {
        title: "API Microsserviços com Docker",
        version: "1.0.0",
      },
    },
    transform: jsonSchemaTransform,
  });

  server.register(scalarAPIReference, {
    routePrefix: "/docs",
  });
}

server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

server.get("/health", (_request: FastifyRequest, reply: FastifyReply) => {
  return reply.status(200).send();
});

server.register(modalityRoutes, { prefix: "/modality" });
server.register(playerRoutes, { prefix: "/player" });
server.register(teamRoutes, { prefix: "/team" });

export { server };
