---
layout: record
title: 01 Render の基本
learning_record: true
service: Render
record_date: 2026-12-05
summary: Render の役割、GitHub Pages・Express・Atlas の構成
status: 基礎・実践記録
---

# 01 Render の基本

記録日: 2026-12-05

## 目的・構成

Render は Git リポジトリから Web Service をビルド・実行するホスティングサービス。今回の学習では GitHub Pages の React と独立した Express サーバーを公開する。

```text
GitHub main
  ├─ react-site/ → GitHub Pages (React)
  └─ server/ → Render (Node.js / Express)
                  └─ MongoDB Atlas (Mongoose)
```

React と Express の API 連携は今後の課題。Render には既存の別サービスがあるため、新規サービスを独立して作成した。

## 用語

- Workspace: サービスを管理する単位。
- Web Service: HTTP リクエストを受ける実行環境。
- Build: 依存関係の取得などの準備。
- Start: サーバープロセスの起動。
- Deploy: ビルドしたコードを実行環境に反映する操作。
- Region: 実行環境の地域。今回は Singapore、Atlas は東京。

## 結果・次の手順

無料 Web Service を作成し live を確認済み。HTTP 実測と CRUD API は未実施。

公式: [Web Services](https://render.com/docs/web-services)
