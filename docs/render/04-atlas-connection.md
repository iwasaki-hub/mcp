---
layout: record
title: 04 MongoDB Atlas との接続
learning_record: true
service: Render
record_date: 2026-12-05
summary: 送信元 IP 許可、最小権限、環境変数と初期接続
status: 実施済み・実クエリ未確認
---

# 04 MongoDB Atlas との接続

記録日: 2026-12-05

## 環境・操作

既存の Atlas Free クラスター LearningCluster（東京）を使用。ユーザー承認後、Render Singapore の Dashboard で確認した送信元 CIDR 2 件のみを Atlas のプロジェクト IP Access List に登録し、再取得で 0 件から 2 件への反映を確認した。共有 IP であり専用 IP ではない。現在の範囲は Dashboard で再確認すること。

既存の学習専用 DB ユーザーには mcp_learning の readWrite と LearningCluster のスコープが付いていた。全 DB に読み書きできる別ユーザーは使用しない方針とした。

## 接続文字列の管理

Render の Environment に MONGODB_URI を設定する。Atlas の Connect → Drivers で取得した URI を使用し、学習 DB 名と認証 DB の指定を確認する。パスワードの予約文字は URL エンコードする。実値は公開リポジトリ、チャット、画像、フロントエンド、ログに保存しない。本記録にも記載しない。

サーバーは process.env.MONGODB_URI を読み、Mongoose の connect が成功してから listen する。接続失敗時は終了する。

## 結果と未確認事項

設定後の Render の live と Server started を確認。初期接続の成功はコードとログから確認できる。実際の認証ユーザー・DB クエリの実測は未確認。/health はドライバーの接続状態を返すもので、実クエリを保証しない。

次は HTTP ヘルスチェック、承認済みの学習データを使った CRUD の実装・検証。

公式: [Atlas 接続](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/) / [Render Outbound IP](https://render.com/docs/outbound-ip-addresses)
