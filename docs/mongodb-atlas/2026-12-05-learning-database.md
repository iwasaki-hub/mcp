---
layout: record
title: MongoDB Atlas 無料環境の構築と独自データベース
learning_record: true
service: MongoDB Atlas
record_date: 2026-12-05
summary: 無料クラスター、公式サンプルデータ、独自DBと3つのコレクションをMCPで構築。
status: 構築・存在確認済み
---

## 学習の方針

文章で理解し、構造図で関係を確認し、MCPで実践する。

## 実践結果（2026年12月4〜5日、日本時間）

| 操作 | 結果 |
| --- | --- |
| 組織一覧 | 1件 |
| プロジェクト作成 | 成功 |
| 無料クラスター作成 | M0 / AWS 東京 / MongoDB 8.0.39 / IDLE |
| 公式サンプル導入 | COMPLETED、44分54秒 |
| DB一覧取得 | 学習用9件、システム2件 |
| 独自DB作成 | 成功、24 KiB |
| コレクション作成 | 3件、存在確認済み |

## 階層を理解する

```text
Atlas
└── Organization
    └── Project
        └── Cluster (M0)
            ├── 公式サンプルDB × 9
            ├── システムDB × 2
            └── mcp_learning
                ├── lessons       教材
                ├── progress      進捗
                └── practice_logs 実践記録
```

プロジェクトは管理単位、クラスターはDBの稼働基盤、データベースはコレクションの入れ物。コレクションにはドキュメントを保存する。

## 公式サンプルデータ

| DB | 内容 | 容量 (MiB) |
| --- | --- | ---: |
| sample_mflix | 映画 | 143.02 |
| sample_training | 研修 | 64.72 |
| sample_airbnb | 宿泊 | 58.44 |
| sample_analytics | 金融 | 14.55 |
| sample_restaurants | 飲食店 | 11.24 |
| sample_weatherdata | 気象 | 4.30 |
| sample_supplies | 販売 | 2.02 |
| sample_geospatial | 地理 | 1.98 |
| sample_guides | 惑星 | 0.07 |

admin と local はシステムDB。容量は一覧取得値の換算で、無料枠使用率ではない。

## MCP実践

- atlas_list_orgs / atlas_list_projects / atlas_create_project
- atlas_list_clusters / atlas_create_free_cluster
- atlas_load_sample_dataset（開始・完了確認）
- remote_atlas_connect / list_databases
- create_collection / list_collections

MongoDBでは存在しないDBにコレクションを作るとDBも作成される。作成前後でDB一覧は11件から12件となり、既存11件の名前と取得容量は一致した。既存データへの書き込みは行っていない。

## 未確認事項と次の学習

ドキュメント登録・件数確認、無料枠の実使用率、サイトとの動的連携は未実施。次は独自DBでCRUDを学ぶ。無料プランを維持し、既存データは変更しない。削除は対象を明示して承認を得る。

[MongoDB公式サンプルデータ](https://www.mongodb.com/docs/atlas/sample-data/)
