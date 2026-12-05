---
layout: record
title: "Render Free で Express をデプロイ"
learning_record: true
service: Render
record_date: 2026-12-05
summary: "無料 Web Service の作成、初回起動失敗、Atlas 接続設定後の起動成功を記録"
status: "実施済み・一部未確認"
---

# 03 Express のデプロイ実績

## 目的・環境

GitHub の server/ を Render Free で起動する。PR #21 のマージコミット 6592d0d を使用。Express 5、Mongoose 8、Node.js 22.16.0。

| 項目 | 設定 |
| --- | --- |
| サービス | mcp-learning-api |
| プラン | Free |
| リージョン | Singapore |
| ブランチ | main |
| Build | `cd server && npm ci` |
| Start | `cd server && npm start` |
| NODE_VERSION | 22.16.0 |
| 自動デプロイ | 無効 |

公開 URL: https://mcp-learning-api.onrender.com/

## 実施結果 (JST)

- 20:15: PR #21 マージ。Server checks、React migration checks、React Pages の PR 検証成功。
- 20:26: 新規 Web Service 作成、初回デプロイ開始。
- 20:27: Node.js 指定・npm ci 成功。82 パッケージ追加、監査 0 件、Build successful。DB 設定前のため起動失敗、update_failed。
- Atlas の送信元 IP 許可を登録し、ユーザーが Render Dashboard で MONGODB_URI を設定。
- 20:53:42: 設定更新によるデプロイ開始。
- 20:54:19: live。ログで found 0 vulnerabilities、Build successful、Server started、Your service is live を確認。

起動コードは DB 接続成功後に HTTP 待ち受けを開始する。そのため初期 DB 接続成功はコードとログから判断できる。実際の DB クエリは未確認。

## 未確認・次の手順

GET / と GET /health の HTTP ステータス・本文を実測する。Render の Health Check Path を /health に設定する際は別途承認を得る。実機、支援技術、CWV、無料枠残量は未確認。React と API の連携は未実装。

[PR #21](https://github.com/iwasaki-hub/mcp/pull/21) / [server README](../../server/README.md) / [Render Web Services](https://render.com/docs/web-services)
