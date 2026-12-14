import { readConfig } from "src/config";
import { getUser } from "../db/queries/users";
import { getFeedByUrl } from "../db/queries/feed";
import {
  createFeedFollow,
  deleteFollow,
  getFeedFollowsForUser,
} from "../db/queries/follow";

export async function handlerFollow(cmdName: string, url: string) {
  const userName = readConfig().currentUserName;
  if (!userName) throw new Error("You need to login first");

  const user = await getUser(userName);
  if (!user) throw new Error("Invalid user, try again");

  const feed = await getFeedByUrl(url);
  if (!feed) throw new Error("Invalid feed, try again");

  const follow = await createFeedFollow(user.id, feed.id);
  if (!follow)
    throw new Error("Already followed or something happened idk and idc");

  console.log(`userName: ${user.name}`);
  console.log(`feedName: ${feed.name}`);
}

export async function handlerFollowing(cmdName: string) {
  const userName = readConfig().currentUserName;
  if (!userName) throw new Error("You need to login first");

  const user = await getUser(userName);
  if (!user) throw new Error("Invalid user, try again");

  const follows = await getFeedFollowsForUser(user.id);
  if (!follows)
    throw new Error(
      "Not followed to anyone or something on our side happened either way non of you bussness",
    );
  let feedNum = 0;
  for (let follow of follows) {
    feedNum++;
    console.log(`feed(${feedNum}): ${follow.feedName}`);
  }
}

export async function handlerUnfollow(cmdName: string, url: string) {
  const feed = await getFeedByUrl(url);
  if (!feed) throw new Error("The url is invalid");

  const userName = readConfig().currentUserName;
  if (!userName) throw new Error("You need to be logged in to unfollow");

  const user = await getUser(userName);
  if (!user) throw new Error("Invalid User");

  const follow = await deleteFollow(user.id, feed.id);
  if (!follow) throw new Error("You aren't followed to this feed");

  console.log(`unfollowed from ${feed.name} successfully`);
}
