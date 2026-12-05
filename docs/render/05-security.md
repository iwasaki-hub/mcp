---
layout: record
title: 05 セキュリティ
learning_record: true
service: Render
record_date: 2026-12-05
summary: IP 制限、秘密情報管理、公開 API の残る課題
status: 対策実施・残課題あり
---

# 05 セキュリティ

記録日: 2026-12-05

## 実施した対策

- Atlas の IP Access List を Render の確認済み送信元範囲に限定した。0.0.0.0/0 は登録していない。
- 学習 DB のみに readWrite を持つ既存ユーザーを選定した。広い権限のユーザーは使用しない方針。
- 接続文字列は Render Dashboard でユーザーが直接設定。MCP で秘密値を取得していない。
- server/.gitignore で .env を除外。起動エラーは秘密情報を含まない汎用メッセージにする。
- npm ci で依存関係を固定し、CI と Render ビルドで監査結果 0 件を確認した（当時の検査結果）。
- 自動デプロイを無効にして意図しないコード反映を避ける。

## 残るリスクと次の手順

共有送信元 IP のため IP 制限だけでは認証の代替にならない。公開 API に CRUD を追加する際は認証・認可、入力検証、レート制限、CORS の許可元、エラー応答、ログの秘匿を設計する。CORS は認証ではない。秘密漏えい時は個別承認のもとで資格情報をローテーションする。

今回のサーバーは稼働確認用のみ。実データの公開 API は未実装。脆弱性の不存在や本番運用の安全性を保証するものではない。

公式: [Render Environment Variables](https://render.com/docs/configure-environment-variables) / [Atlas Security](https://www.mongodb.com/docs/atlas/architecture/current/security/)
