import { PaperRows } from "@/components/molecules/paper-rows";
import type { PaperRow } from "@/hooks/interview-state";
import type { Messages } from "@/messages/en";

type PrdSoFarProps = { rows: PaperRow[]; texts: Messages["interview"]["paper"]; className?: string };

export function PrdSoFar({ rows, texts, className = "" }: PrdSoFarProps) {
  return (
    <aside aria-labelledby="prd-so-far" className={`relative ${className}`}>
      <div aria-hidden="true" className="absolute inset-x-1 top-6 -bottom-8 origin-bottom-right rotate-[2.5deg] rounded-3xl bg-teal-mid" />
      <div className="relative h-full rounded-t-3xl bg-white px-5 pt-6.5 pb-10 xl:px-8">
        <h2 id="prd-so-far" className="font-display text-25 leading-[1.2] font-semibold xl:text-31">
          {texts.title}
        </h2>
        <PaperRows rows={rows} texts={texts} />
      </div>
    </aside>
  );
}
