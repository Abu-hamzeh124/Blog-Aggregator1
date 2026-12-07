import { exit } from "process";
import { readConfig, setUser } from "src/config";
import {
  createUser,
  deleteUsers,
  getUser,
  getUsers,
} from "../schema/queries/users";

export async function handlerLogin(cmdName: string, name: string) {
  const user = await getUser(name);
  if (!user) throw new Error(`User ${name} not found`);

  setUser(name);

  console.log(`Logged in as ${name}`);
}

export async function handlerRegister(cmdName: string, name: string) {
  const user = await createUser(name);
  if (!user) throw new Error(`User ${user} not found`);

  setUser(user.name);
  console.log("The user is created successfully!");
}

export async function handlerReset(cmdName: string) {
  const users = await deleteUsers();
  if (!users) throw new Error(`Failed deleting`);

  console.log("Deleted every user successfully.");
}

export async function handlerUsers(cmdName: string) {
  const users = await getUsers();
  if (!users) throw new Error(`Failed outputting users.`);

  const config = readConfig();

  for (let user of users) {
    if (user.name === config.currentUserName) {
      console.log(`* ${user.name} (current)`);
    } else {
      console.log(`* ${user.name}`);
    }
  }
}
