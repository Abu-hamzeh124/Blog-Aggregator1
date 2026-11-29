import { exit } from "process";
import { commandsRegistry, runCommand } from "./cfgCmd";

async function main() {
  const cmd = process.argv.slice(2);
  if (cmd.length < 1) {
    console.log("No command is given");
    exit(1);
  }

  const cmdName = cmd[0];
  const arg = cmd.slice(1);

  runCommand(commandsRegistry, cmdName, ...arg);
}

await main();
