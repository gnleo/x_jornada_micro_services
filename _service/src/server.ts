import fastify, { FastifyReply, FastifyRequest } from "fastify";
import "./broker/subscriber.ts";
const server = fastify();

server.get("/health", async (_request: FastifyRequest, reply: FastifyReply) => {
  return reply.status(200).send();
});

export { server };
