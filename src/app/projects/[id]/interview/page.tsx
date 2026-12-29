import type { Metadata } from "next";
import { InterviewTemplate } from "@/components/templates/interview-template";
import { messages } from "@/messages/en";
import { sampleInterview } from "./sample-interview";

export const metadata: Metadata = { title: messages.interview.title };
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: sampleInterview.id }];
}

export default function InterviewPage() {
  const { title, idea, questions } = sampleInterview;
  return (
    <InterviewTemplate
      project={{ title, idea }}
      questions={questions}
      siteName={messages.site.name}
      messages={messages.interview}
    />
  );
}
