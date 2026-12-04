import "server-only";

import { getSession } from "@/lib/session";
import { getUsers } from "@/lib/users";

export async function getCurrentUser() {
  const session = await getSession();

  if (!session) return null;

  const users = await getUsers();

  const user = users.find((item) => item.id === session.userId);

  if (!user) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}