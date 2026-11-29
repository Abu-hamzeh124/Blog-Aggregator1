import { handlerLogin } from "./handlers/login";

export type CommandHandler = (cmdName: string, ...args: string[]) => void;
export type CommandsRegistry = Record<string, CommandHandler>;

export const commandsRegistry: CommandsRegistry = {
  login: handlerLogin,
};

export function registerCommand(
  registry: CommandsRegistry,
  cmdName: string,
  handler: CommandHandler,
) {
  registry[cmdName] = handler;
}

export function runCommand(
  registry: CommandsRegistry,
  cmdName: string,
  ...args: string[]
) {
  if (!registry[cmdName]) throw new Error("Invalid command name");

  const func = registry[cmdName];
  func(cmdName, ...args);

  console.log(`Finished running the command ${cmdName}`);
}
