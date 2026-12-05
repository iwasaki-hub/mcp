---
layout: record
title: 08 EJS ダッシュボードの構築と公開
learning_record: true
service: Render
record_date: 2026-12-05
summary: Express の SSR 画面、品質検証、Render 再デプロイの結果を記録
status: デプロイ成功・公開 HTTP 未確認
---

# 08 EJS ダッシュボードの構築と公開

## 目的・環境

既存の React 学習サイトとは別に、Express と EJS 7.0.2 による読み取り専用の SSR 画面を作成する。Render Free (Singapore)、Node.js 22.16.0、MongoDB Atlas の既存学習環境を利用。DB・秘密情報・課金設定は変更しない。

## 実装

- GET /dashboard: 固定 EJS テンプレートにドライバー接続状態の真偽値を渡し HTML を生成する。ブラウザ側 JavaScript は不要。
- GET /dashboard.css: Emerald Tech のレスポンシブ CSS。
- GET /: 従来の稼働確認 JSON を維持。
- GET /health: 従来の接続状態 JSON と HTTP 200/503 を維持。
- EJS のエスケープ出力、CSP、no-store、秘密情報非公開。DB クエリや書き込み機能なし。

React の CSR と EJS の SSR を比較できる。EJS の状態表示はリクエスト時点のもので、自動監視ではない。

## CI・品質検証（PR #24）

コミット 42b28bf で Server checks と React Pages が成功。npm ci 成功、監査で脆弱性検出 0 件、HTTP テスト 4 件成功・失敗 0 件。EJS HTML+CSS の gzip 合計は接続・切断とも 2.36 KiB（予算 100 KiB）。ブラウザ JS なし。

Chromium の 320/375/768/895/896/897/1280px でブラウザテスト成功。CSS、横溢れ、キーボード、スキップリンク、リンク高さ、接続切替、文字拡大・間隔の模擬、health 遷移を確認。CSP は HTTP テストで確認し、利用者スタイル模擬のブラウザテストでは CSP をバイパスした。実機・支援技術・CWV は未確認であり、WCAG 適合宣言ではない。

Node.js の punycode と url.parse() の非推奨警告あり。監査成功は脆弱性の不存在を保証しない。

[PR #24](https://github.com/iwasaki-hub/mcp/pull/24) / [Server checks](https://github.com/iwasaki-hub/mcp/actions/runs/47518537387) / [React Pages](https://github.com/iwasaki-hub/mcp/actions/runs/47518537375)

## Render 再デプロイ実績 (JST)

main のマージコミット 4a826e744f269a19426140d6ca8387f74170a844 を API から手動デプロイ。対象は mcp-learning-api のみ。

- 2026-12-05 21:17:20 開始、21:17:49 完了（約29秒）。
- Render MCP のデプロイ状態 live を確認。
- ログ: Node.js 22.16.0、83 パッケージ追加、84 パッケージ監査、脆弱性検出 0 件、Build successful、Server started、Your service is live。
- 起動コードは DB 接続成功後に listen するため、初期接続成功はコードと起動ログで確認。DB 実クエリは未確認。

## 公開 HTTP 検証

Web 閲覧と curl で4エンドポイントへのアクセスを試したが、実行環境のアクセス制限・DNS解決失敗により HTTP ステータス・本文を取得できなかった。curl の HTTP 000 は HTTP 応答ではない。Render の対象 GET リクエストログも取得結果 0 件だった。サービス障害と断定しない。

| URL | 期待値（未実測） |
| --- | --- |
| [dashboard](https://mcp-learning-api.onrender.com/dashboard) | 200、EJS HTML |
| [health](https://mcp-learning-api.onrender.com/health) | 200、接続状態 JSON |
| [root](https://mcp-learning-api.onrender.com/) | 200、既存 JSON |
| [CSS](https://mcp-learning-api.onrender.com/dashboard.css) | 200、text/css |

## 次の手順

公開ブラウザで4 URL の HTTP ステータス、本文、CSS 適用を確認し、証跡を追記する。実クエリ、Render ヘルスチェック設定、無料枠残量は引き続き未確認。CRUD は別工程で承認範囲を守る。
