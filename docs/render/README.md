# Render 学習記録

更新日: 2026-12-05

Render Free と Express、MongoDB Atlas Free を使ったバックエンド構築の記録。実施結果と未確認事項を区別する。

## 学習順序

1. [Render の基本](01-render-overview.md)
2. [Render MCP の利用](02-render-mcp.md)
3. [Express のデプロイ実績](03-express-deployment.md)
4. [Atlas 接続](04-atlas-connection.md)
5. [セキュリティ](05-security.md)
6. [無料プランの運用](06-free-plan.md)
7. [トラブルシューティング](07-troubleshooting.md)
8. [EJS ダッシュボードの構築と公開](08-ejs-dashboard.md)

## 現状

PR #21 を main に統合し、Render でビルド・起動・live を確認。起動時の MongoDB 接続もコードとログから確認した。PR #24 で EJS ダッシュボードを追加し、2026-12-05 21:17:49 JST に再デプロイ live を確認。CI の HTTP・Chromium 7幅検証成功、EJS HTML+CSS gzip 2.36 KiB。公開 HTTP はアクセス制約で未確認。DB 実クエリ、ヘルスチェック設定、無料枠残量も未確認。

## 記録方針

日本語 Markdown で実行日、目的、環境、操作、結果、未確認事項、次の手順を記録する。秘密情報・個人情報・非公開データは保存しない。公開用学習記録は [AGENTS.md](../../AGENTS.md) の front matter と検証ルールに従う。

関連: [Express サーバー](../../server/README.md) / [PR #21](https://github.com/iwasaki-hub/mcp/pull/21) / [Render 公式資料](https://render.com/docs)
