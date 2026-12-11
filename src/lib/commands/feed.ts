import { XMLParser } from "node_modules/fast-xml-parser/src/fxp";
import { getUser } from "../db/queries/users";
import { readConfig } from "src/config";
import { createFeed } from "../db/queries/feed";
import { Feed, User } from "../db/schema";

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

export async function handlerAgg(cmdName: string) {
  const rssFeed = await fetchFeed("https://www.wagslane.dev/index.xml");

  console.log(JSON.stringify(rssFeed));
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

  printFeed(feed, user);
}

function printFeed(feed: Feed, user: User) {
  console.log(JSON.stringify(feed));
  console.log(JSON.stringify(user));
}
