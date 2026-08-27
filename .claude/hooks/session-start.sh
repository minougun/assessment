#!/bin/bash
# Claude Code on the web のセッション開始時に依存関係をインストールする。
# ローカルの CLI セッションでは何もしない。
set -euo pipefail

# リモート(web)セッション以外では何もしない
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
    exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"

# コンテナのキャッシュを活かすため npm ci ではなく npm install を使う
npm install --no-audit --no-fund

echo "SessionStart hook: dependencies installed (npm run lint / npm test が使えます)"
