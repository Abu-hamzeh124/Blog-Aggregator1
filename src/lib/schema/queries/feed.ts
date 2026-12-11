import { fetchFeed } from "src/lib/commands/feed";

export async function handlerAgg(cmdName: string) {
  const rssFeed = await fetchFeed("https://www.wagslane.dev/index.xml");

  console.log(JSON.stringify(rssFeed));
}
