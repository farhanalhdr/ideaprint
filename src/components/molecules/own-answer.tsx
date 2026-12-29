import { AnswerFrame } from "@/components/atoms/answer-frame";
import { ownAnswerLimit } from "@/contracts/interview";

type OwnAnswerProps = {
  label: string;
  placeholder: string;
  topic: string;
  text: string;
  isChosen: boolean;
  onWrite: (text: string) => void;
};

export function OwnAnswer({ label, placeholder, topic, text, isChosen, onWrite }: OwnAnswerProps) {
  return (
    <AnswerFrame isChosen={isChosen} idleTone="bg-teal-dark" topic={topic} preview={text}>
      <div className={isChosen ? "text-ink" : "text-white"}>
        <label
          htmlFor="own-answer"
          className={isChosen ? "block px-5 pt-3.5 font-bold lg:px-7" : "sr-only"}
        >
          {label}
        </label>
        <textarea
          id="own-answer"
          rows={1}
          maxLength={ownAnswerLimit}
          placeholder={placeholder}
          value={text}
          onChange={(event) => onWrite(event.target.value)}
          onClick={() => text.trim() && !isChosen && onWrite(text)}
          className={`field-sizing-content block w-full resize-none px-5 wrap-anywhere outline-none placeholder:text-white lg:px-7 lg:text-20 lg:leading-[1.35] ${
            isChosen ? "pb-3.5" : "py-4 lg:py-6.5"
          }`}
        />
      </div>
    </AnswerFrame>
  );
}
