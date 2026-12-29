import { useLayoutEffect, useRef } from "react";
import { findPaperGap } from "./paper-gap";

function measure(element: HTMLElement, board: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = element;
  while (node && node !== board) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { top, bottom: top + element.offsetHeight };
}

function arrange(board: HTMLElement) {
  const list = board.querySelector<HTMLElement>("[data-paper-rows]");
  const strip = board.querySelector<HTMLElement>("[data-strip]");
  if (!list) return;
  const rows = [...list.children] as HTMLElement[];
  rows.forEach((row) => (row.style.marginTop = ""));
  if (!strip || !list.offsetParent) return;
  const gap = findPaperGap(rows.map((row) => measure(row, board)), measure(strip, board));
  if (gap) rows[gap.index].style.marginTop = `${gap.space}px`;
}

export function usePaperGap() {
  const board = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = board.current;
    if (!element) return;
    arrange(element);
    const observer = new ResizeObserver(() => arrange(element));
    observer.observe(element);
    return () => observer.disconnect();
  });

  return board;
}
