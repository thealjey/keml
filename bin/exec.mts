import { spawn } from "node:child_process";

export const exec = (command: string) =>
  new Promise<void>((resolve, reject) =>
    spawn(command, {
      stdio: "inherit",
      shell: true,
      env: { ...process.env, NODE_ENV: process.env["NODE_ENV"] },
    })
      .on("close", code => (code === 0 ? resolve : reject)())
      .on("error", reject),
  );
