import {
  handlerLogin,
  handlerRegister,
  handlerReset,
  handlerUsers,
} from "./lib/commands/users";
import { handlerAddFeed, handlerAgg, handlerFeeds } from "./lib/commands/feed";
import {
  handlerFollow,
  handlerFollowing,
  handlerUnfollow,
} from "./lib/commands/follow";
import { User } from "./lib/db/schema";

export type CommandHandler = (
  cmdName: string,
  ...args: string[]
) => Promise<void>;
export type CommandsRegistry = Record<string, CommandHandler>;

export const commandsRegistry: CommandsRegistry = {
  login: handlerLogin,
  register: handlerRegister,
  reset: handlerReset,
  users: handlerUsers,
  agg: handlerAgg,
  addfeed: handlerAddFeed,
  feeds: handlerFeeds,
  follow: handlerFollow,
  following: handlerFollowing,
  unfollow: handlerUnfollow,
};

export function registerCommand(
  registry: CommandsRegistry,
  cmdName: string,
  handler: CommandHandler,
) {
  registry[cmdName] = handler;
}

export async function runCommand(
  registry: CommandsRegistry,
  cmdName: string,
  ...args: string[]
) {
  if (!registry[cmdName]) throw new Error("Invalid command name");

  const func = registry[cmdName];
  await func(cmdName, ...args);

  console.log(`Finished running the command ${cmdName}`);
}
