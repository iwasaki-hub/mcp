---
layout: record
title: 06 無料プランの運用
learning_record: true
service: Render
record_date: 2026-12-05
summary: 無料稼働枠の共有、休止、利用量確認
status: 調査済み・残量未確認
---

# 06 無料プランの運用

記録日: 2026-12-05

## 現状

既存の別サービスと、新規の mcp-learning-api は Free Web Service。Atlas も既存 Free クラスターを利用。今回、有料プランへの変更は行っていない。

## 運用の考え方

調査時の Render 公式案内では、無料 Web Service の月間稼働枠はワークスペース全体で 750 時間、15 分間リクエストがない場合は休止する。複数サービスで枠を共有し、通信量やビルド時間の制限も別にある。条件は変更されうるので運用時に公式資料を確認する。

31 日間、2 サービスが各 4 時間/日稼働すると仮定した試算は 248 時間。これは実績ではない。常時起動を前提としない学習用途とし、休止回避目的の定期アクセスは行わない。

## 未確認・次の手順

実際の無料枠残量、通信量、ビルド枠、請求設定は未確認。Dashboard の Billing / Usage を確認する。有料化や課金設定の変更は個別承認が必要。無料であることは全費用が常にゼロである保証ではない。

公式: [Free instances](https://render.com/docs/free) / [Pricing](https://render.com/pricing)
