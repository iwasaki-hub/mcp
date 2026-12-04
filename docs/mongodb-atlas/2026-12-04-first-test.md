---
layout: record
title: MongoDB Atlas MCP 初回体験
learning_record: true
service: MongoDB Atlas
record_date: 2026-12-04
summary: プロジェクト一覧の読み取り操作を実行し、MCPの応答を確認。
status: ツール応答済み・DB接続未確認
---
# MongoDB Atlas MCP 初回体験

- 実施日: 2026-12-04 (JST)
- 環境: ChatGPT の MongoDB Atlas 連携
- 目的: プロジェクト一覧取得による読み取り操作の体験

## 実行結果

操作: `atlas_list_projects` (`limit: 10`)

```json
{"projects": [], "totalCount": 0}
```

ツールは正常応答したが、取得できたプロジェクトは0件。対象アカウントの認証・権限・プロジェクトの有無は未確認。実際のDB接続、検索、集計は未実施。

## 安全性

読み取り操作のみ。DB作成・変更、課金、アクセス設定変更は実施していない。

## 次の手順

1. Atlas 管理画面で接続対象とプロジェクトの有無を確認する。
2. 必要な読み取り権限を確認する。
3. 練習用環境でクラスター・DB一覧とサンプルデータの検索・集計を検証する。
