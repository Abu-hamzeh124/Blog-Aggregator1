import { eq, sql } from "node_modules/drizzle-orm";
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

export async function markFeedFetched(id: string) {
  const [result] = await db
    .update(feeds)
    .set({
      lastFetchedAt: new Date(Date.now()),
      updatedAt: new Date(Date.now()),
    })
    .returning();
  if (!result) return undefined;

  return result;
}

export async function getFeed(name: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.name, name));
  if (!result) return undefined;

  return result;
}

export async function getFeedsForUser(userId: string) {
  const result = await db.execute(sql`SELECT feeds.*
FROM feeds
INNER JOIN feed_follows
    ON feeds.id = feed_follows.feed_id
WHERE feed_follows.user_id = ${userId}
ORDER BY feeds.last_fetched_at ASC NULLS FIRST
LIMIT 1;`);
  if (!result) return undefined;

  return result;
}
