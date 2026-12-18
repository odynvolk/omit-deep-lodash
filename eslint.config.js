"use strict";

const js = require("@eslint/js");
const stylistic = require("@stylistic/eslint-plugin");

const cjsGlobals = {
  __dirname: "readonly",
  __filename: "readonly",
  module: "writable",
  process: "readonly",
  require: "readonly"
};

module.exports = [
  js.configs.recommended,
  {
    files: ["**/*.js"],
    plugins: {"@stylistic": stylistic},
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: cjsGlobals
    },
    rules: {
      "camelcase": 2,
      "curly": [2, "multi-line"],
      "dot-notation": [2, {allowKeywords: true}],
      "eqeqeq": 2,
      "new-cap": 2,
      "no-alert": 2,
      "no-array-constructor": 2,
      "no-caller": 2,
      "no-console": 1,
      "no-eval": 2,
      "no-extend-native": 2,
      "no-extra-bind": 2,
      "no-global-assign": 2,
      "no-implied-eval": 2,
      "no-iterator": 2,
      "no-label-var": 2,
      "no-labels": 2,
      "no-lone-blocks": 2,
      "no-loop-func": 2,
      "no-multi-str": 2,
      "no-new": 2,
      "no-new-func": 2,
      "no-new-object": 2,
      "no-new-wrappers": 2,
      "no-octal-escape": 2,
      "no-path-concat": 2,
      "no-process-exit": 2,
      "no-proto": 2,
      "no-return-assign": 2,
      "no-script-url": 2,
      "no-sequences": 2,
      "no-shadow": 2,
      "no-shadow-restricted-names": 2,
      "no-undef-init": 2,
      "no-unused-expressions": 2,
      "no-use-before-define": [2, {functions: false, variables: true}],
      "no-with": 2,
      "strict": [2, "global"],
      "yoda": [2, "never"],

      "@stylistic/brace-style": [2, "1tbs", {allowSingleLine: false}],
      "@stylistic/comma-spacing": 2,
      "@stylistic/eol-last": 2,
      "@stylistic/function-call-spacing": 2,
      "@stylistic/key-spacing": [2, {beforeColon: false, afterColon: true}],
      "@stylistic/keyword-spacing": 2,
      "@stylistic/new-parens": 2,
      "@stylistic/no-extra-parens": [2, "functions"],
      "@stylistic/no-multi-spaces": 2,
      "@stylistic/no-trailing-spaces": 2,
      "@stylistic/quotes": [2, "double"],
      "@stylistic/semi": [2, "always"],
      "@stylistic/semi-spacing": [2, {before: false, after: true}],
      "@stylistic/space-before-blocks": 2,
      "@stylistic/space-before-function-paren": [2, {anonymous: "always", named: "never"}],
      "@stylistic/space-infix-ops": 2,
      "@stylistic/space-unary-ops": [2, {words: true, nonwords: false}]
    }
  }
];
