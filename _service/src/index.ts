import { server } from "./server.ts";

server.listen({ host: "0.0.0.0", port: 3332 }).then(() => {
  console.log(`HTTP service consumer running at port: 3332`);
});
