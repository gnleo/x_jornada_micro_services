import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(3333),
  NODE_ENV: z.enum(["development", "production", "test"]),
  POSTGRES_USER: z.string(),
  POSTGRES_PASSWORD: z.string(),
  POSTGRES_DB: z.string(),
  DATABASE_URL: z.url().startsWith("postgresql://"),
  BROKER_URL: z.url().startsWith("amqp://"),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  throw new Error(`Invalid env.file: ${z.prettifyError(_env.error)}`);
}

export const env = _env.data;
