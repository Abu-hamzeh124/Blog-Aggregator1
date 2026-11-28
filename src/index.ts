import { readConfig, setUser, Config } from "./config";

async function main() {
  await setUser("Ibrahim");
  const outConfig = await readConfig();
  console.log(outConfig);
}

await main();