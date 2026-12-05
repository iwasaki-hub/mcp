---
layout: record
title: 02 Render MCP の利用
learning_record: true
service: Render
record_date: 2026-12-05
summary: サービス作成、デプロイ状況・ログ確認と MCP の制限
status: 実施済み・一部未確認
---

# 02 Render MCP の利用

記録日: 2026-12-05

## 実施内容

ChatGPT の Render MCP でワークスペース・サービス一覧、設定、デプロイ一覧、ログを読み取った。ユーザー承認後、既存サービスと別の無料 Web Service を作成した。

## 操作の流れ

1. list_workspaces で対象を確認する。
2. list_services / get_service で重複・既存設定を確認する。
3. plan=free、autoDeploy=no、対象リポジトリとブランチを指定して create_web_service を実行する。
4. list_deploys / get_deploy で状態を確認する。
5. list_logs でビルドと起動を検証する。
6. 必要なときだけ trigger_deploy を利用する。既に live または進行中なら重複実行を避ける。

## 今回の制限

作成ツールでは Root Directory と Health Check Path の指定ができなかった。ビルド・起動コマンドで server ディレクトリを指定した。送信元 IP と無料枠の実消費量も直接取得できなかったため Dashboard を併用した。秘密環境変数はユーザーが Dashboard で直接設定し、MCP から値を取得していない。

## 次の手順

ヘルスチェック設定と HTTP 実測。サービス作成・設定変更は承認範囲を確認する。

公式: [Render MCP](https://render.com/docs/mcp-server)
