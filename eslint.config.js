import js from "@eslint/js";
import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist", "android", "node_modules", "vendor", "public/build", "storage", "tools/output"]),
  {
    files: ["resources/js/**/*.js", "vite.config.js", "eslint.config.js"],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser }
    },
    rules: {
      "no-unused-vars": ["warn", { args: "none", caughtErrors: "none" }],
      "no-useless-assignment": "warn",
      // catch {} kosong disengaja untuk fitur opsional (localStorage, konfeti, dll.)
      "no-empty": ["error", { allowEmptyCatch: true }]
    }
  },
  {
    files: ["tools/**/*.cjs"],
    extends: [js.configs.recommended],
    languageOptions: { sourceType: "commonjs", globals: { ...globals.node } },
    rules: { "no-useless-assignment": "warn" }
  }
]);
