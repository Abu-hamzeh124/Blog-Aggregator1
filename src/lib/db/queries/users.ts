import { eq } from "drizzle-orm";
import { db } from "..";
import { users } from "../schema";

export async function createUser(name: string) {
  const [result] = await db.insert(users).values({ name: name }).returning();
  if (!result) return undefined;

  return result;
}

export async function getUser(name: string) {
  const [result] = await db.select().from(users).where(eq(users.name, name));
  if (!result) return undefined;

  return result;
}

export async function getUserById(id: string) {
  const [result] = await db.select().from(users).where(eq(users.id, id));
  if (!result) return undefined;

  return result;
}
export async function deleteUsers() {
  const result = await db.delete(users).returning();
  if (!result) return undefined;

  return result;
}

export async function getUsers() {
  const result = await db.select().from(users);
  if (!result) return undefined;

  return result;
}
