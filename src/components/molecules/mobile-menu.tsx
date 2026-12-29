"use client";

import { useRef } from "react";
import { Logo } from "@/components/atoms/logo";
import { NavLink } from "@/components/atoms/nav-link";
import type { Messages } from "@/messages/en";

const cards = ["bg-white", "bg-sky", "bg-cream"];

type MobileMenuProps = Messages["header"]["menu"] & {
  siteName: string;
  signIn: string;
  action: string;
  unavailable: string;
  className?: string;
};

export function MobileMenu({
  open,
  close,
  title,
  items,
  prompt,
  siteName,
  signIn,
  action,
  unavailable,
  className = "",
}: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  function hide() {
    dialog.current?.close();
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className={`pressable focus-on-dark h-11 rounded-full bg-white text-16 font-bold text-ink ${className}`}
      >
        {open}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="focus-on-light m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-deep text-ink open:flex open:flex-col"
      >
        <div className="flex h-19 shrink-0 items-center justify-between px-5">
          <Logo name={siteName} />
          <button
            type="button"
            onClick={hide}
            className="pressable focus-on-dark h-11 rounded-full bg-white px-6 text-16 font-bold"
          >
            {close}
          </button>
        </div>
        <ul>
          {items.map(({ label, text, href }, index) => (
            <li key={label} className={`relative -mb-11 h-47.5 rounded-t-[1.75rem] px-6 pt-7 ${cards[index]}`}>
              <span onClick={href ? hide : undefined} className="block font-display text-39 leading-[1.2] font-semibold">
                <NavLink
                  label={label}
                  href={href}
                  unavailableLabel={unavailable}
                  className={href ? "after:absolute after:inset-0" : ""}
                />
              </span>
              <p className="mt-1.5 text-16">
                {text}
                {!href && <span className="block font-semibold">{unavailable}</span>}
              </p>
            </li>
          ))}
        </ul>
        <div className="focus-on-dark relative grow rounded-t-[1.75rem] bg-teal px-5 pt-7 pb-8 text-white">
          <p className="font-display text-39 leading-[1.2] font-semibold">{prompt}</p>
          <a
            href="#idea"
            onClick={hide}
            className="pressable mt-9 flex h-16 items-center justify-center rounded-full bg-accent text-20 font-bold text-ink"
          >
            {action}
          </a>
          <NavLink
            label={signIn}
            unavailableLabel={unavailable}
            className="mt-3 flex h-16 items-center justify-center rounded-full bg-teal-dark text-20 font-bold"
          />
        </div>
      </dialog>
    </>
  );
}
