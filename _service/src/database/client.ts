import { defineRelations } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema.ts";

const pool = new Pool({
  connectionString: "postgresql://micro:service@localhost:5432/project",
});

const relations = defineRelations(schema);

const dbService = drizzle({ client: pool, relations });

export { dbService };
