import { describe, expect, it } from "vitest";
import { readEnv } from "./env";

const DATABASE_URL = "postgresql://user:pass@127.0.0.1:5432/db";

describe("readEnv", () => {
  it("menolak DATABASE_URL yang kosong atau bukan PostgreSQL", () => {
    expect(() => readEnv({})).toThrow("DATABASE_URL");
    expect(() => readEnv({ DATABASE_URL: "https://example.com" })).toThrow("DATABASE_URL");
  });

  it("tidak menampilkan nilai rahasia di pesan error", () => {
    expect(() => readEnv({ DATABASE_URL: "mysql://user:rahasia@host/db" })).toThrow(
      expect.objectContaining({ message: expect.not.stringContaining("rahasia") }),
    );
  });

  it("menganggap kunci AI yang kosong sebagai belum diisi", () => {
    expect(readEnv({ DATABASE_URL, AI_API_KEY: "", AI_MODEL: "" })).toEqual({
      DATABASE_URL,
      AI_API_KEY: undefined,
      AI_MODEL: undefined,
    });
  });
});
