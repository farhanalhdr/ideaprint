import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import {
  assumptionStatuses,
  detailLevels,
  findingStatuses,
  findingTypes,
  languages,
  priorities,
  productTypes,
  projectStatuses,
  sectionStatuses,
  sectionTypes,
  versionReasons,
} from "../../contracts/project";

export const language = pgEnum("language", languages);
export const productType = pgEnum("product_type", productTypes);
export const detailLevel = pgEnum("detail_level", detailLevels);
export const projectStatus = pgEnum("project_status", projectStatuses);
export const sectionType = pgEnum("section_type", sectionTypes);
export const sectionStatus = pgEnum("section_status", sectionStatuses);
export const priority = pgEnum("priority", priorities);
export const assumptionStatus = pgEnum("assumption_status", assumptionStatuses);
export const findingType = pgEnum("finding_type", findingTypes);
export const findingStatus = pgEnum("finding_status", findingStatuses);
export const versionReason = pgEnum("version_reason", versionReasons);
export const aiStage = pgEnum("ai_stage", ["understand", "interview", "outline", "write", "review", "revise"]);
export const aiOutcome = pgEnum("ai_outcome", ["ok", "invalid_output", "refused", "failed"]);
export const userStatus = pgEnum("user_status", ["active", "disabled"]);

const id = () => uuid("id").primaryKey().defaultRandom();
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () =>
  timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date());

export const users = pgTable("users", {
  id: id(),
  email: text("email").notNull().unique(),
  name: text("name"),
  language: language("language").notNull().default("en"),
  status: userStatus("status").notNull().default("active"),
  createdAt: createdAt(),
});

export const projects = pgTable(
  "projects",
  {
    id: id(),
    ownerId: uuid("owner_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    idea: text("idea").notNull(),
    productType: productType("product_type").notNull(),
    language: language("language").notNull(),
    detail: detailLevel("detail").notNull(),
    status: projectStatus("status").notNull().default("interview"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [index("projects_owner_updated_idx").on(table.ownerId, table.updatedAt)],
);

const projectId = () =>
  uuid("project_id")
    .notNull()
    .references(() => projects.id, { onDelete: "cascade" });

export const answers = pgTable(
  "answers",
  {
    id: id(),
    projectId: projectId(),
    position: integer("position").notNull(),
    topic: text("topic").notNull(),
    question: jsonb("question").notNull(),
    optionIds: text("option_ids").array().notNull().default([]),
    text: text("text"),
    skipped: boolean("skipped").notNull().default(false),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [uniqueIndex("answers_project_position_idx").on(table.projectId, table.position)],
);

export const sections = pgTable(
  "sections",
  {
    id: id(),
    projectId: projectId(),
    type: sectionType("type").notNull(),
    position: integer("position").notNull(),
    status: sectionStatus("status").notNull().default("pending"),
    version: integer("version").notNull().default(1),
    content: jsonb("content"),
    updatedAt: updatedAt(),
  },
  (table) => [uniqueIndex("sections_project_type_idx").on(table.projectId, table.type)],
);

export const requirements = pgTable(
  "requirements",
  {
    id: id(),
    sectionId: uuid("section_id")
      .notNull()
      .references(() => sections.id, { onDelete: "cascade" }),
    code: text("code").notNull(),
    position: integer("position").notNull(),
    description: text("description").notNull(),
    priority: priority("priority").notNull(),
    criteria: text("criteria").array().notNull().default([]),
  },
  (table) => [uniqueIndex("requirements_section_code_idx").on(table.sectionId, table.code)],
);

export const assumptions = pgTable(
  "assumptions",
  {
    id: id(),
    projectId: projectId(),
    text: text("text").notNull(),
    status: assumptionStatus("status").notNull().default("open"),
    createdAt: createdAt(),
  },
  (table) => [index("assumptions_project_idx").on(table.projectId)],
);

export const findings = pgTable(
  "findings",
  {
    id: id(),
    projectId: projectId(),
    sectionId: uuid("section_id")
      .notNull()
      .references(() => sections.id, { onDelete: "cascade" }),
    requirementId: uuid("requirement_id").references(() => requirements.id, { onDelete: "set null" }),
    type: findingType("type").notNull(),
    message: text("message").notNull(),
    quotes: jsonb("quotes").$type<{ sectionId: string; text: string }[]>().notNull().default([]),
    status: findingStatus("status").notNull().default("open"),
    createdAt: createdAt(),
  },
  (table) => [index("findings_project_idx").on(table.projectId)],
);

export const versions = pgTable(
  "versions",
  {
    id: id(),
    projectId: projectId(),
    number: integer("number").notNull(),
    reason: versionReason("reason").notNull(),
    content: jsonb("content").notNull(),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
  },
  (table) => [uniqueIndex("versions_project_number_idx").on(table.projectId, table.number)],
);

export const aiRuns = pgTable(
  "ai_runs",
  {
    id: id(),
    projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }),
    stage: aiStage("stage").notNull(),
    model: text("model").notNull(),
    promptVersion: text("prompt_version").notNull(),
    inputTokens: integer("input_tokens").notNull(),
    outputTokens: integer("output_tokens").notNull(),
    costUsd: numeric("cost_usd", { precision: 12, scale: 6 }).notNull(),
    outcome: aiOutcome("outcome").notNull(),
    createdAt: createdAt(),
  },
  (table) => [index("ai_runs_project_idx").on(table.projectId)],
);
