import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const forbid = (files, group, message) => ({
  files,
  rules: { "no-restricted-imports": ["error", { patterns: [{ group, message }] }] },
});

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  forbid(
    ["src/components/**", "src/hooks/**"],
    ["@/server/*", "**/server/**"],
    "Komponen dan hook tidak boleh mengimpor kode server.",
  ),
  forbid(
    ["src/server/ai/**"],
    ["next", "next/*", "@/app/*", "@/server/db/*", "@/server/services/*", "@/server/queue/*", "**/db/**", "**/services/**", "**/queue/**"],
    "server/ai tidak boleh mengenal database, antrean, atau Next.js.",
  ),
  globalIgnores([".next/**", "out/**", "next-env.d.ts"]),
]);
