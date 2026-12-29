import { AnswerFrame } from "@/components/atoms/answer-frame";
import { Icon } from "@/components/atoms/icon";
import type { Option } from "@/contracts/interview";

type AnswerOptionProps = {
  option: Option;
  topic: string;
  earlierLabel?: string;
  goesInto: string;
  isChosen: boolean;
  onPick: (optionId: string) => void;
};

export function AnswerOption({ option, topic, earlierLabel, goesInto, isChosen, onPick }: AnswerOptionProps) {
  const { id, label, hint, preview } = option;

  return (
    <>
      <AnswerFrame isChosen={isChosen} idleTone="bg-white" topic={topic} preview={preview}>
        <label className="relative flex min-h-18 cursor-pointer items-center justify-between gap-4 px-5 py-3 text-ink lg:min-h-26 lg:px-7">
          <input
            type="radio"
            name="answer"
            value={id}
            checked={isChosen}
            onChange={() => onPick(id)}
            className="absolute inset-0 cursor-pointer appearance-none outline-none"
          />
          <span>
            <span className="block font-display text-20 leading-[1.2] font-semibold lg:text-25">{label}</span>
            <span
              className={`mt-0.5 block lg:mt-2.5 ${
                earlierLabel ? "font-bold text-teal" : isChosen ? "text-ink" : "text-slate"
              }`}
            >
              {earlierLabel ?? hint}
            </span>
          </span>
          {isChosen && (
            <span className="-mr-1 grid size-8.5 shrink-0 place-items-center rounded-full bg-ink text-accent lg:-mr-3 lg:size-11">
              <Icon name="check" className="size-4.5 lg:size-5.5" />
            </span>
          )}
        </label>
      </AnswerFrame>
      {isChosen && (
        <div className="mx-3 -mt-9.5 rounded-b-[1.25rem] bg-white px-4 pt-12 pb-1.5 text-ink lg:hidden">
          <p className="font-bold text-teal">{goesInto}</p>
          <p>{preview}</p>
        </div>
      )}
    </>
  );
}
