import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // The engine is pure TypeScript: it must work without React, Next.js or a browser.
    files: ["src/engine/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "react",
                "react-dom",
                "react/*",
                "next",
                "next/*",
                "next-intl",
                "next-intl/*",
              ],
              message: "src/engine must stay free of React and Next.js.",
            },
            {
              group: ["@/app/*", "@/components/*", "@/i18n/*", "@/worlds/*"],
              message: "src/engine must not depend on the rest of the app.",
            },
          ],
        },
      ],
      "no-restricted-globals": [
        "error",
        ...["window", "document", "navigator", "location", "localStorage", "sessionStorage"].map(
          (name) => ({ name, message: "src/engine must not use browser globals." }),
        ),
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The original single-file game, kept for reference only.
    "prototype/**",
  ]),
]);

export default eslintConfig;
