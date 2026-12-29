"use client";

import { useRef, useState, type FormEvent } from "react";
import { SelectField } from "@/components/atoms/select-field";
import {
  findIdeaProblem,
  ideaLength,
  type DetailLevel,
  type IdeaProblem,
  type Language,
  type ProductType,
} from "@/contracts/project";
import type { Messages } from "@/messages/en";

function describe(problem: IdeaProblem, idea: string, texts: Messages["ideaForm"]["problems"]) {
  const limit = problem.code === "idea_too_short" ? ideaLength.min : ideaLength.max;
  return texts[problem.code]
    .replace("{limit}", limit.toLocaleString("en"))
    .replace("{length}", idea.trim().length.toLocaleString("en"))
    .replace("{difference}", problem.difference.toLocaleString("en"));
}

export function IdeaForm(props: Messages["ideaForm"]) {
  const [idea, setIdea] = useState("");
  const [productType, setProductType] = useState<ProductType>("mobile_app");
  const [language, setLanguage] = useState<Language>("en");
  const [detail, setDetail] = useState<DetailLevel>("full");
  const [checked, setChecked] = useState<"never" | "failed" | "passed">("never");
  const ideaField = useRef<HTMLTextAreaElement>(null);

  const problem = checked === "failed" ? findIdeaProblem(idea) : null;
  const notice = problem ? describe(problem, idea, props.problems) : checked === "passed" ? props.notConnected : "";

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const isRejected = findIdeaProblem(idea) !== null;
    setChecked(isRejected ? "failed" : "passed");
    if (isRejected) ideaField.current?.focus();
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div className="focus-on-light rounded-[1.75rem] bg-white p-3 text-ink lg:p-6">
        <textarea
          ref={ideaField}
          id="idea"
          name="idea"
          aria-label={props.ideaLabel}
          aria-invalid={problem !== null}
          aria-describedby="idea-notice"
          placeholder={props.placeholder}
          rows={3}
          value={idea}
          onChange={(event) => {
            setIdea(event.target.value);
            if (checked === "passed") setChecked("never");
          }}
          className="field-sizing-content block max-h-80 min-h-29.5 w-full scroll-mt-32 resize-none rounded-2xl p-3 text-20 leading-normal placeholder:text-slate lg:min-h-24.5 lg:p-0 lg:px-2 lg:pt-0.5 lg:text-25 lg:leading-[1.35]"
        />
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5">
          <div className="flex flex-wrap gap-1.5 lg:gap-2">
            <SelectField
              name="productType"
              label={props.productTypeLabel}
              value={productType}
              options={props.productTypes}
              onChange={setProductType}
            />
            <SelectField
              name="language"
              label={props.languageLabel}
              value={language}
              options={props.languages}
              onChange={setLanguage}
            />
            <SelectField
              name="detail"
              label={props.detailLabel}
              value={detail}
              options={props.detailLevels}
              onChange={setDetail}
            />
          </div>
          <button
            type="submit"
            aria-disabled={problem !== null}
            className={`h-14 w-full rounded-full px-8 text-20 font-bold lg:h-16 lg:w-auto ${
              problem ? "cursor-default bg-line text-slate" : "pressable bg-accent"
            }`}
          >
            {props.submit}
          </button>
        </div>
      </div>
      <div
        className={`mt-3.5 min-h-6 items-start gap-3 px-3 text-on-dark lg:flex ${notice ? "flex text-white" : "hidden"}`}
      >
        <span
          aria-hidden="true"
          className={`mt-1.5 size-3 shrink-0 rounded-full ${problem ? "bg-accent" : "bg-sky"}`}
        />
        <p id="idea-notice" role="status" className={notice ? "lg:text-20" : ""}>
          {notice || props.footnote}
        </p>
      </div>
    </form>
  );
}
