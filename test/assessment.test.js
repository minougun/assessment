'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { assessment, answers } = require('../assessment-core.js');

test('同じ名前なら常に同じ診断結果を返す', () => {
    assert.equal(assessment('太郎'), assessment('太郎'));
    assert.equal(assessment('Alice'), assessment('Alice'));
});

test('{userName} のプレースホルダーがすべて名前に置き換わる', () => {
    for (const name of ['太郎', 'Alice', 'ゆ', 'a'.repeat(20)]) {
        const result = assessment(name);
        assert.ok(!result.includes('{userName}'), `未置換のプレースホルダーが残っています: ${result}`);
        assert.ok(result.startsWith(`${name}のいいところは`), `名前で始まっていません: ${result}`);
    }
});

test('文字コードの合計を answers の件数で割った余りが添字になる', () => {
    const name = '太郎';
    const sum = [...name].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const expected = answers[sum % answers.length].replace(/{userName}/g, name);
    assert.equal(assessment(name), expected);
});

test('answers はすべて {userName} を含む空でない文字列である', () => {
    assert.ok(answers.length > 0);
    for (const answer of answers) {
        assert.equal(typeof answer, 'string');
        assert.ok(answer.includes('{userName}'), `{userName} を含みません: ${answer}`);
    }
});

test('空文字列でも例外にならず先頭の診断結果を返す', () => {
    assert.equal(assessment(''), answers[0].replace(/{userName}/g, ''));
});
