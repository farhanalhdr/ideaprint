import { eq } from "drizzle-orm";
import { db } from "./db/client";
import { users } from "./db/schema";

const LOCAL_EMAIL = "owner@localhost";

export async function getCurrentUser() {
  await db.insert(users).values({ email: LOCAL_EMAIL }).onConflictDoNothing({ target: users.email });
  const [user] = await db.select().from(users).where(eq(users.email, LOCAL_EMAIL));
  return user;
}
