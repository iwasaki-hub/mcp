---
layout: record
title: 07 トラブルシューティング
learning_record: true
service: Render
record_date: 2026-12-05
summary: 初回起動失敗の解決と再発時の切り分け
status: 実施済み・診断案あり
---

# 07 トラブルシューティング

記録日: 2026-12-05

## 実際に発生した問題

初回 Render デプロイはビルド成功後に update_failed となった。

```text
Build successful
Startup failed: check database configuration and network access
Exited with status 1
```

当時は MONGODB_URI 未設定。コードは DB 接続失敗時に終了する。ログのメッセージは汎用的であり、これだけで個別のネットワーク障害やパスワード誤りを特定できない。

## 解決した手順

1. Render Dashboard の Connect / Outbound で送信元 IP を確認。
2. 承認後、Atlas IP Access List に 2 件を追加して再取得。
3. 学習専用ユーザーの権限を読み取り専用で確認。
4. ユーザーが Render の Environment に MONGODB_URI を設定。
5. 設定更新後のデプロイが live になったことと Server started を確認。重複デプロイは実行しなかった。

## 再発時の切り分け

| 症状 | 確認する内容 |
| --- | --- |
| npm ci が失敗 | server/package-lock.json、Node.js バージョン、実行ディレクトリ |
| DB 接続失敗 | URI の設定有無、予約文字のエンコード、DB 認証、IP 許可、Atlas の状態 |
| ポート検出失敗 | DB 初期接続、PORT、0.0.0.0 での待ち受け |
| live だが HTTP 応答なし | デプロイ状態、休止からの復帰、HTTP ステータス、ログ |
| /health が 503 | Mongoose の接続状態、ネットワーク・認証設定 |

ログや問い合わせに秘密値を貼らない。設定を変更する前に原因を確認し、承認範囲を守る。

## 未確認・次の手順

公開 HTTP 実測、DB 実クエリ、Render の /health 設定は未確認。上記の再発時チェックは診断案であり、すべてを実際に発生させて検証したわけではない。

公式: [Troubleshooting deploys](https://render.com/docs/troubleshooting-deploys)
