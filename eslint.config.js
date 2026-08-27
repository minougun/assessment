'use strict';

const stylistic = require('@stylistic/eslint-plugin');

const browserGlobals = {
    document: 'readonly',
    window: 'readonly',
    console: 'readonly',
    twttr: 'readonly'
};

const commonJsGlobals = {
    module: 'writable',
    require: 'readonly',
    __dirname: 'readonly',
    globalThis: 'readonly',
    console: 'readonly',
    process: 'readonly'
};

const rules = {
    'no-unused-vars': 'error',
    'no-undef': 'error',
    'prefer-const': 'error',
    'no-var': 'error',
    eqeqeq: ['error', 'always'],
    '@stylistic/semi': ['error', 'always'],
    '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
    '@stylistic/indent': ['error', 4, { SwitchCase: 1 }]
};

const plugins = { '@stylistic': stylistic };

module.exports = [
    {
        ignores: ['node_modules/**']
    },
    {
        // ブラウザから直接読み込まれるスクリプト
        files: ['assessment.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'script',
            globals: browserGlobals
        },
        plugins,
        rules
    },
    {
        // ブラウザと Node の両方から読み込まれる UMD モジュール
        files: ['assessment-core.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'script',
            globals: { ...browserGlobals, ...commonJsGlobals }
        },
        plugins,
        rules
    },
    {
        // Node で動くテストとツール設定
        files: ['test/**/*.js', 'eslint.config.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'commonjs',
            globals: commonJsGlobals
        },
        plugins,
        rules
    }
];
