import { env } from "./env.ts";
import { server } from "./server.ts";

const port = env.PORT;
server.listen({ host: "0.0.0.0", port }).then(() => {
  console.log(`HTTP server running at port: ${port}}`);
  console.log(`Swagger documentation: <http://localhost:${port}/docs>`);
});
