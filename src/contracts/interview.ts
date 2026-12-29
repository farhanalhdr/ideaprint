export const ownAnswerLimit = 2000;

export type Option = { id: string; label: string; hint: string; preview: string };
export type Question = { id: string; topic: string; topicLabel: string; text: string; options: Option[] };
export type Answer = { questionId: string; optionIds: string[]; text: string | null; skipped: boolean };
