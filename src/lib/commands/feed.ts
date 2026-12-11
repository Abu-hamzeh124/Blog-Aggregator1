import { XMLParser } from "node_modules/fast-xml-parser/src/fxp";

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
