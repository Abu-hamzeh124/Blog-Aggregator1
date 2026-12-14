import { eq } from "node_modules/drizzle-orm";
import { db } from "..";
import { feedFollows, feeds, users } from "../schema";

export async function createFeedFollow(userId: string, feedId: string) {
  const [result] = await db
    .insert(feedFollows)
    .values({ userId: userId, feedId: feedId })
    .returning();
  if (!result) return undefined;

  return result;
}

export async function getFeedFollowsForUser(userId: string) {
  const result = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAt: feedFollows.updatedAt,
      feedName: feeds.name,
      userName: users.name,
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .where(eq(feedFollows.userId, userId));
  if (!result) return undefined;

  return result;
}

export async function deleteFollow(userID: string, feedId: string) {
  const [result] = await db
    .delete(feedFollows)
    .where(eq(feedFollows.userId, userID) && eq(feedFollows.feedId, feedId))
    .returning();
  if (!result) return undefined;

  return result;
}
