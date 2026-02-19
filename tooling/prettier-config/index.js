/** @typedef {import("prettier").Config} PrettierConfig */

/** @type {PrettierConfig} */
const prettierConfig = {
  singleQuote: true,
  tabWidth: 2,
  semi: true,
  trailingComma: 'all',
  printWidth: 80,
  arrowParens: 'always',
  jsxSingleQuote: false,
  bracketSpacing: true,
  endOfLine: 'auto',
  bracketSameLine: false,
  plugins: ['@ianvs/prettier-plugin-sort-imports'],
  importOrder: [
    '^react$',
    '^react/(.*)$',
    '^next',
    '^[a-z]',
    '^@(?!/)(.*)$',
    '^@/(.*)$',
    '^src/',
    '^[./]',
  ],
  importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy'],
};

export default prettierConfig;
