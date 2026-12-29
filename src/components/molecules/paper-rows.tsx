import type { PaperRow } from "@/hooks/interview-state";
import type { Messages } from "@/messages/en";

const pendingWidths = [
  ["w-9/10", "w-2/3"],
  ["w-4/5", "w-19/20"],
  ["w-19/20", "w-3/4"],
];

type PaperRowsProps = { rows: PaperRow[]; texts: Messages["interview"]["paper"]; isSheet?: boolean };

function lowerFirst(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

export function PaperRows({ rows, texts, isSheet = false }: PaperRowsProps) {
  return (
    <ul data-paper-rows={isSheet ? undefined : ""} className="mt-4.5 flex flex-col gap-3.5">
      {rows.map(({ topic, label, text, status }, index) => {
        if (status === "current" && !isSheet) return null;
        if (status === "skipped") {
          return (
            <li key={topic} className="-mx-2 rounded-[1.125rem] bg-cream-pale px-4 py-3.5 xl:-mx-3">
              <p className="font-bold">{texts.skippedTitle.replace("{topic}", lowerFirst(label))}</p>
              <p className="mt-1 text-slate">{texts.skippedText}</p>
            </li>
          );
        }
        if (status === "pending") {
          return (
            <li key={topic} className="pb-1.5">
              <p className="font-bold text-slate">{label}</p>
              {pendingWidths[index % pendingWidths.length].map((width) => (
                <span key={width} className={`mt-2.5 block h-3 rounded-full bg-line ${width}`} />
              ))}
            </li>
          );
        }
        const isCurrent = status === "current";
        return (
          <li key={topic} className={isCurrent ? "-mx-5 bg-accent px-5 py-3.5" : ""}>
            <p className={`font-bold ${isCurrent ? "" : "text-teal"}`}>{label}</p>
            <p
              className={`text-20 leading-[1.4] wrap-anywhere whitespace-pre-line ${isCurrent ? "font-semibold" : ""}`}
            >
              {text}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
