import { describe, expect, it } from "vitest";
import { findIdeaProblem } from "./project";

describe("findIdeaProblem", () => {
  it("menerima ide 50 sampai 20.000 karakter", () => {
    expect(findIdeaProblem("a".repeat(50))).toBeNull();
    expect(findIdeaProblem("a".repeat(20_000))).toBeNull();
  });

  it("menyebut jumlah karakter yang kurang atau lebih", () => {
    expect(findIdeaProblem("a".repeat(49))).toEqual({ code: "idea_too_short", difference: 1 });
    expect(findIdeaProblem("a".repeat(20_001))).toEqual({ code: "idea_too_long", difference: 1 });
  });

  it("tidak menghitung spasi di awal dan akhir", () => {
    expect(findIdeaProblem(" ".repeat(80))).toEqual({ code: "idea_too_short", difference: 50 });
  });
});
