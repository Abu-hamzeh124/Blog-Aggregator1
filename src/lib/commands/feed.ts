import { XMLParser } from "node_modules/fast-xml-parser/src/fxp";
import { getUser, getUserById } from "../db/queries/users";
import { readConfig } from "src/config";
import {
  createFeed,
  getFeed,
  getFeeds,
  getFeedsForUser,
} from "../db/queries/feed";
import { Feed, User } from "../db/schema";
import { createFeedFollow, getFeedFollowsForUser } from "../db/queries/follow";

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

function printFeed(feed: Feed, user: User) {
  console.log(JSON.stringify(feed));
  console.log(JSON.stringify(user));
}

export async function fetchFeed(feedUrl: string) {
  const feedString = await (
    await fetch(feedUrl, {
      headers: {
        "User-Agent": "gator",
      },
    })
  ).text();
  if (!feedString) throw new Error("Couldn't fetch the feed");

  const xmlParser = new XMLParser({
    processEntities: false,
  });
  const rssFeed: RSSFeed = xmlParser.parse(feedString).rss;
  console.log(rssFeed);
  if (
    !rssFeed ||
    !rssFeed.channel ||
    !rssFeed.channel.title ||
    !rssFeed.channel.description ||
    !rssFeed.channel.link ||
    !rssFeed.channel.item
  ) {
    throw new Error("Invalid feed");
  }

  const items = [];
  if (Array.isArray(rssFeed.channel.item)) {
    for (let i of rssFeed.channel.item) {
      if (!i.description || !i.link || !i.pubDate || !i.title) continue;
      items.push(i);
    }
  }

  rssFeed.channel.item = items;

  return rssFeed;
}

export async function getNextFeedToFetch() {
  const userName = readConfig().currentUserName;
  if (!userName) throw new Error("Login first");

  const user = await getUser(userName);
  if (!user) throw new Error("Invalid user");

  const feeds = await getFeedsForUser(user.id);
  if (!feeds) throw new Error("Query error");

  return feeds[0];
}

export async function handlerAddFeed(
  cmdName: string,
  name: string,
  url: string,
) {
  const userName = readConfig().currentUserName;
  if (!userName) throw new Error("login to add a feed");

  const user = await getUser(userName);
  if (!user) throw new Error("Couldn't find user");

  const feed = await createFeed(name, url, user.id);
  if (!feed) throw new Error("Couldn't create feed");

  const follow = await createFeedFollow(user.id, feed.id);
  if (!follow)
    throw new Error("Already followed or something happened idk and idc");

  console.log(`userName: ${user.name}`);
  console.log(`feedName: ${feed.name}`);
  printFeed(feed, user);
}

export async function handlerFeeds(cmdName: string) {
  const feeds = await getFeeds();
  if (!feeds) throw new Error("Couldn't get feeds");

  let feedNum = 0;
  for (let feed of feeds) {
    feedNum++;
    const userName = (await getUserById(feed.userId))?.name;

    console.log(`Feed(${feedNum})`);
    console.log(`Name: ${feed.name}`);
    console.log(`URL: ${feed.url}`);
    console.log(`UserName: ${userName}`);
  }
}
