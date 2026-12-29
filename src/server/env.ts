import { z } from "zod";

const optionalText = z
  .string()
  .optional()
  .transform((value) => value || undefined);

const schema = z.object({
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/, error: "DATABASE_URL di .env belum diisi dengan benar." }),
  AI_API_KEY: optionalText,
  AI_MODEL: optionalText,
});

export function readEnv(source: Record<string, string | undefined>) {
  const result = schema.safeParse(source);
  if (!result.success) {
    throw new Error(result.error.issues.map((issue) => issue.message).join(" "));
  }
  return result.data;
}

export const env = readEnv(process.env);
