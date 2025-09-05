import { createRequire } from "module";

const require = createRequire(import.meta.url);
const universeNative = require("eslint-config-universe/flat/native.js");
const universeTSAnalysis = require("eslint-config-universe/flat/shared/typescript-analysis.js");
const prettier =
  require("eslint-config-prettier").flat || require("eslint-config-prettier");

const prettierArr =
  prettier && prettier.flat
    ? prettier.flat
    : Array.isArray(prettier)
      ? prettier
      : [prettier];

const ignoreGlobs = [
  "node_modules/**",
  "android/**",
  "ios/**",
  "build/**",
  "dist/**",
  ".expo/**",
  ".expo-shared/**",
  "coverage/**",
  "package-lock.json",
  "yarn.lock",
  ".vscode/**",
  "*.log",
];

export default [
  { ignores: ignoreGlobs },
  ...universeNative,
  ...universeTSAnalysis,
  ...prettierArr,

  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: require("@typescript-eslint/parser"),
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: process.cwd(),
        ecmaFeatures: { jsx: true },
        ecmaVersion: 2020,
        sourceType: "module",
      },
    },
    rules: {
      // keep React-specific relaxations
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",

      // prefer TypeScript _-prefixed unused args
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],

      // hooks enforcement (react-hooks v5+)
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // TypeScript-friendly replacements
      "no-use-before-define": "off",
      "@typescript-eslint/no-use-before-define": ["error"],
      "no-shadow": "off",
      "@typescript-eslint/no-shadow": ["error"],

      // import rules similar to Airbnb
      "import/extensions": [
        "error",
        "ignorePackages",
        { js: "never", jsx: "never", ts: "never", tsx: "never" },
      ],
      "import/no-extraneous-dependencies": ["error", { devDependencies: true }],

      // relax some strict TS checks for migration
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
];
