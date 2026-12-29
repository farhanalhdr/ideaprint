"use client";

import Link from "next/link";
import { StepFolder } from "@/components/molecules/step-folder";
import { InterviewBar } from "@/components/organisms/interview-bar";
import { InterviewProgress } from "@/components/organisms/interview-progress";
import { PrdSheet } from "@/components/organisms/prd-sheet";
import { PrdSoFar } from "@/components/organisms/prd-so-far";
import { QuestionForm } from "@/components/organisms/question-form";
import type { Question } from "@/contracts/interview";
import { useInterview } from "@/hooks/use-interview";
import { usePaperGap } from "@/hooks/use-paper-gap";
import type { Messages } from "@/messages/en";

type InterviewTemplateProps = {
  project: { title: string; idea: string };
  questions: Question[];
  siteName: string;
  messages: Messages["interview"];
};

export function InterviewTemplate({ project, questions, siteName, messages }: InterviewTemplateProps) {
  const interview = useInterview(questions);
  const board = usePaperGap();
  const { folders, paper } = messages;
  const progressLabel = messages.progress
    .replace("{current}", String(interview.current))
    .replace("{estimated}", String(questions.length));

  return (
    <div className="focus-on-dark flex min-h-dvh flex-col">
      <InterviewBar
        siteName={siteName}
        projectTitle={project.title}
        phase={interview.phase}
        statuses={messages.status}
      />
      <div className="flex grow flex-col lg:grid lg:grid-cols-[4.5rem_minmax(0,1fr)_4.5rem_4.5rem]">
        <Link href="/" className="focus-on-light h-18 -outline-offset-4 lg:mt-5 lg:h-auto">
          <StepFolder tone="done" name={folders.idea} detail={project.idea} />
        </Link>
        <main className="relative z-10 -mt-8.5 grow overflow-clip rounded-[1.75rem] bg-teal pt-2.5 pb-3 lg:mt-0 lg:rounded-t-[2.25rem] lg:rounded-b-none lg:p-0">
          <div
            ref={board}
            className="relative narrow-width lg:grid lg:min-h-full lg:grid-cols-12 lg:gap-x-5 lg:px-[clamp(1.5rem,3.61vw,3.25rem)]"
          >
            <div className="lg:relative lg:z-10 lg:col-span-6 lg:row-start-1 lg:pt-11 lg:pb-12">
              <InterviewProgress
                label={progressLabel}
                current={interview.current}
                reached={interview.reached}
                estimated={questions.length}
              >
                <PrdSheet
                  projectTitle={project.title}
                  progressLabel={progressLabel}
                  rows={interview.paper}
                  texts={paper}
                  className="lg:hidden"
                />
              </InterviewProgress>
              <QuestionForm interview={interview} texts={messages} />
            </div>
            <PrdSoFar
              rows={interview.paper}
              texts={paper}
              className="hidden lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-12 lg:block"
            />
          </div>
        </main>
        <div className="-mt-7 h-18.5 lg:mt-5 lg:h-auto">
          <StepFolder tone="next" number="3" name={folders.outline} nameOnPhone={folders.outlineNext} detail={folders.outlineDetail} />
        </div>
        <div className="hidden lg:mt-5 lg:block">
          <StepFolder tone="later" number="4" name={folders.draft} detail={folders.draftDetail} />
        </div>
      </div>
    </div>
  );
}
