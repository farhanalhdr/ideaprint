import { randomUUID } from "node:crypto";
import { inArray } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { getCurrentUser } from "../current-user";
import { db, pool } from "../db/client";
import { projects, users } from "../db/schema";
import { countProjects } from "./projects";

const createdUserIds: string[] = [];

async function createUser() {
  const [user] = await db
    .insert(users)
    .values({ email: `test-${randomUUID()}@localhost` })
    .returning();
  createdUserIds.push(user.id);
  return user;
}

afterAll(async () => {
  await db.delete(users).where(inArray(users.id, createdUserIds));
  await pool.end();
});

describe("countProjects", () => {
  it("hanya menghitung PRD milik pengguna itu", async () => {
    const owner = await createUser();
    const other = await createUser();
    await db.insert(projects).values({
      ownerId: owner.id,
      title: "Clinic queue",
      idea: "Aplikasi antrean klinik",
      productType: "mobile_app",
      language: "id",
      detail: "full",
    });

    expect(await countProjects(owner.id)).toBe(1);
    expect(await countProjects(other.id)).toBe(0);
  });
});

describe("getCurrentUser", () => {
  it("selalu mengembalikan pengguna lokal yang sama", async () => {
    const [first, second] = await Promise.all([getCurrentUser(), getCurrentUser()]);
    expect(first.id).toBe(second.id);
  });
});
