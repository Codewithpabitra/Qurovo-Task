import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import type { User } from "@/types/user";

const USERS_FILE = path.join(process.cwd(), "data", "users.json");

async function ensureUsersFile() {
  await fs.mkdir(path.dirname(USERS_FILE), { recursive: true });

  try {
    await fs.access(USERS_FILE);
  } catch {
    await fs.writeFile(USERS_FILE, "[]", "utf-8");
  }
}

export async function getUsers(): Promise<User[]> {
  await ensureUsersFile();

  const content = await fs.readFile(USERS_FILE, "utf-8");
  const users: unknown = JSON.parse(content);

  if (!Array.isArray(users)) {
    throw new Error("Invalid users data.");
  }

  return users as User[];
}

export async function saveUsers(users: User[]): Promise<void> {
  await ensureUsersFile();

  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}
