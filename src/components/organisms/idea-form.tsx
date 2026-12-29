"use client";

import { useRef, useState, type FormEvent } from "react";
import { SelectField } from "@/components/atoms/select-field";
import { findIdeaProblem, type DetailLevel, type Language, type ProductType } from "@/contracts/project";
import type { Messages } from "@/messages/en";

export function IdeaForm(props: Messages["ideaForm"]) {
  const [idea, setIdea] = useState("");
  const [productType, setProductType] = useState<ProductType>("mobile_app");
  const [language, setLanguage] = useState<Language>("en");
  const [detail, setDetail] = useState<DetailLevel>("full");
  const [notice, setNotice] = useState<{ text: string; isError: boolean } | null>(null);
  const ideaField = useRef<HTMLTextAreaElement>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const problem = findIdeaProblem(idea);
    if (problem) {
      const count = problem.difference.toLocaleString("en");
      setNotice({ text: props.problems[problem.code].replace("{count}", count), isError: true });
      ideaField.current?.focus();
      return;
    }
    setNotice({ text: props.notConnected, isError: false });
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-card bg-white p-4 text-ink lg:rounded-panel lg:p-5 lg:pl-8"
    >
      <textarea
        ref={ideaField}
        id="idea"
        name="idea"
        aria-label={props.ideaLabel}
        aria-invalid={notice?.isError ?? false}
        aria-describedby="idea-notice"
        placeholder={props.placeholder}
        rows={3}
        value={idea}
        onChange={(event) => {
          setIdea(event.target.value);
          setNotice(null);
        }}
        className="field-sizing-content block max-h-80 min-h-28 w-full scroll-mt-8 resize-none rounded-lg p-2 text-lg leading-normal placeholder:text-muted lg:min-h-26 lg:p-0 lg:pt-2.5 lg:pr-3 lg:text-[1.3125rem]"
      />
      <p
        id="idea-notice"
        role="status"
        className={`px-2 text-base font-semibold not-empty:mt-3 lg:px-0 ${notice?.isError ? "text-rose-deep" : "text-blue-deep"}`}
      >
        {notice?.text}
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex flex-wrap gap-1.5 lg:-ml-2 lg:gap-2">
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
          className="h-14 w-full cursor-pointer rounded-card bg-blue px-8 text-lg font-bold text-white transition-colors hover:bg-blue-deep sm:w-auto"
        >
          {props.submit}
        </button>
      </div>
    </form>
  );
}
