import os from "os";
import path from "path";
import { writeFile, readFile } from "fs/promises";

export type Config = {
  dbUrl: string;
  currentUserName?: string;
};

function getConfigFilePath(): string {
  return path.join(os.homedir(), ".gatorconfig.json");
}

function writeConfig(cfg: Config): Promise<void> {
  const raw = {
    db_url: cfg.dbUrl,
    current_user_name: cfg.currentUserName,
  };
  return writeFile(getConfigFilePath(), JSON.stringify(raw, null, 2));
}

function validateConfig(rawConfig: any): Config {
  if (!rawConfig || typeof rawConfig.db_url !== "string") throw new Error("Invalid Config: db_url is required");

  const config: Config = {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name,
  };

  return config;
}

export async function setUser(userName: string) {
  console.log(getConfigFilePath());
  const cfg = await readConfig();
  cfg.currentUserName = userName
  await writeConfig(cfg);
}

export async function readConfig() {
  const fileOut = await readFile(getConfigFilePath(), "utf-8");
  const fileToJson = JSON.parse(fileOut);
  const config = validateConfig(fileToJson);
  return config;
}
