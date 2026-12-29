import type { Answer } from "@/contracts/interview";

export type SendResult = "sent" | "unavailable" | "offline";

const failedOnce = new Set<string>();

export async function sendSampleAnswer({ questionId }: Answer): Promise<SendResult> {
  if (!navigator.onLine) return "offline";
  await new Promise((resolve) => setTimeout(resolve, 900));

  const shouldFail = new URLSearchParams(window.location.search).get("sample") === "ai-failed";
  if (shouldFail && !failedOnce.has(questionId)) {
    failedOnce.add(questionId);
    return "unavailable";
  }
  return "sent";
}
