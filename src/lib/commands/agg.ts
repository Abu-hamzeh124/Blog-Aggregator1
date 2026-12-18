import { markFeedFetched } from "../db/queries/feed";
import { fetchFeed, getNextFeedToFetch } from "./feed";

function parseDuration(durStr: string) {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const reg = durStr.match(regex);
  if (!reg || reg.length === 0) return 1;

  let res = Number(reg[1]);
  if (reg[2] === "s") {
    res *= 1000;
  } else if (reg[2] === "m") {
    res *= 60000;
  } else if (reg[2] === "h") {
    res *= 3600000;
  }
  return res;
}

async function scrapeFeeds() {
  const feed: any = await getNextFeedToFetch();

  const fetched = await fetchFeed(feed.url);
  await markFeedFetched(feed.id);

  const items = fetched.channel.item;
  for (let item of items) {
    console.log(item.title);
  }
}

export async function handlerAgg(cmdName: string, time_between_reqs: string) {
  console.log(`Collecting feeds every ${time_between_reqs}...`);
  const timeBetweenRequests = parseDuration(time_between_reqs);

  await scrapeFeeds();
  const interval = setInterval(async () => {
    await scrapeFeeds();
  }, timeBetweenRequests);

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(interval);
      resolve();
    });
  });
}
