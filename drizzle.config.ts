import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "src/schema/tables.ts",
  out: "src/schema/db",
  dialect: "postgresql",
  dbCredentials: {
    url: "postgres://postgres:@localhost:5432/gator?sslmode=disable",
  },
});