export const productTypes = ["web_app", "mobile_app", "saas", "marketplace", "internal_tool", "other"] as const;
export const languages = ["id", "en"] as const;
export const detailLevels = ["concise", "full"] as const;
export const projectStatuses = ["interview", "outline", "writing", "ready"] as const;

export const sectionTypes = [
  "summary",
  "problem",
  "goals",
  "users",
  "scope",
  "user_flow",
  "functional_requirements",
  "non_functional",
  "risks",
  "open_questions",
] as const;
export const sectionStatuses = ["pending", "writing", "retrying", "done", "failed"] as const;
export const priorities = ["must", "should", "later"] as const;
export const assumptionStatuses = ["open", "confirmed", "corrected"] as const;
export const findingTypes = ["empty", "metric_without_number", "missing_criteria", "vague", "contradiction"] as const;
export const findingStatuses = ["open", "ignored", "fixed"] as const;
export const versionReasons = ["generated", "ai_revision", "manual", "restored"] as const;

export const ideaLength = { min: 50, max: 20_000 } as const;

export type ProductType = (typeof productTypes)[number];
export type Language = (typeof languages)[number];
export type DetailLevel = (typeof detailLevels)[number];
export type IdeaProblem = { code: "idea_too_short" | "idea_too_long"; difference: number };

export function findIdeaProblem(idea: string): IdeaProblem | null {
  const length = idea.trim().length;
  if (length < ideaLength.min) {
    return { code: "idea_too_short", difference: ideaLength.min - length };
  }
  if (length > ideaLength.max) {
    return { code: "idea_too_long", difference: length - ideaLength.max };
  }
  return null;
}
