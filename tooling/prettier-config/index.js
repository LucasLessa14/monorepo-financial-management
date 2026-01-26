/** @typedef {import("prettier").Config} PrettierConfig */

/** @type {PrettierConfig} */
const prettierConfig = {
  singleQuote: false,
  tabWidth: 2,
  semi: true,
  trailingComma: 'es5',
  printWidth: 100,
  arrowParens: 'always',
  jsxSingleQuote: false,
  bracketSpacing: true,
  endOfLine: 'lf',
  bracketSameLine: false,
};

export default prettierConfig;
