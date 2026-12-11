import { eq } from "node_modules/drizzle-orm";
import { db } from "..";
import { feeds } from "../schema";

export async function createFeed(name: string, url: string, userId: string) {
  const [result] = await db
    .insert(feeds)
    .values({ name, url, userId })
    .returning();
  if (!result) return undefined;

  return result;
}

export async function getFeeds() {
  const result = await db.select().from(feeds);
  if (!result) return undefined;

  return result;
}

export async function getFeedByUrl(url: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
  if (!result) return undefined;

  return result;
}
