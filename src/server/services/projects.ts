import { eq } from "drizzle-orm";
import { db } from "../db/client";
import { projects } from "../db/schema";

export function countProjects(ownerId: string) {
  return db.$count(projects, eq(projects.ownerId, ownerId));
}
