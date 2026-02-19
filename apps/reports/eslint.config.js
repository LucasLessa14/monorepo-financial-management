import nodejsConfig from '@financial-management/eslint-config/nodejs';

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...nodejsConfig,
  {
    ignores: ['node_modules/**', 'dist/**', 'build/**', '*.config.js'],
  },
  {
    files: ['**/*test*.ts', '**/test-*.ts'],
    rules: {
      'no-console': 'off',
    },
  },
];
