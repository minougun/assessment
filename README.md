# assessment

あなたのいいところ診断ゲーム

`assessment.html` をブラウザで開くと動きます。ビルドは不要です。

## 開発

```bash
npm install   # 依存関係(ESLint)のインストール
npm run lint  # ESLint
npm test      # node --test によるテスト
```

診断ロジック（`answers` と `assessment()`）は `assessment-core.js` にあり、
ブラウザからは `window.assessmentCore`、Node からは `require()` で利用できます。
DOM 操作は `assessment.js` に分かれています。

## Claude Code on the web

`.claude/hooks/session-start.sh` が SessionStart hook として登録されており、
web セッションの開始時に `npm install` を実行します。
ローカルの CLI セッションでは何もしません（`CLAUDE_CODE_REMOTE` で分岐）。
