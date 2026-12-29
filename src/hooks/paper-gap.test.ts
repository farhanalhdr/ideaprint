import { describe, expect, it } from "vitest";
import { findPaperGap } from "./paper-gap";

const rows = [
  { top: 80, bottom: 130 },
  { top: 145, bottom: 225 },
  { top: 240, bottom: 290 },
];

describe("findPaperGap", () => {
  it("menggeser baris pertama yang tertutup jawaban, sisanya ikut turun", () => {
    expect(findPaperGap(rows, { top: 230, bottom: 340 })).toEqual({ index: 1, space: 219 });
  });

  it("tidak menggeser apa pun kalau semua baris muat di atas jawaban", () => {
    expect(findPaperGap(rows, { top: 400, bottom: 512 })).toBeNull();
  });
});
