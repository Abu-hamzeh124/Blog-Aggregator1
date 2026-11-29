import { exit } from "process";
import { setUser } from "src/config";

export function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    console.log("Please provide a username");
    exit(1);
  };

  const userName = args[0];
  setUser(userName);

  console.log(`Logged in as ${userName}`);
}