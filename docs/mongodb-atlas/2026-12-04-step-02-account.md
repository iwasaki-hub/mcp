---
layout: record
title: MongoDB Atlas MCP ステップ2 アカウント接続確認
learning_record: true
service: MongoDB Atlas
record_date: 2026-12-04
summary: 組織一覧の取得に成功。プロジェクト・クラスターは0件。
status: 管理API応答確認済み・DB接続未確認
---
# MongoDB Atlas MCP ステップ2：アカウント接続確認

- 実施日: 2026-12-04 (JST)
- 環境: ChatGPT の MongoDB Atlas MCP
- 目的: 管理APIの接続範囲を読み取り専用で確認

## 実行結果

| 操作 | 結果 |
| --- | --- |
| `atlas_list_orgs` | 1件 |
| `atlas_list_projects` | 0件 |
| 組織IDを指定した `atlas_list_projects` | 0件 |
| `atlas_list_clusters` | 0件 |

一覧操作はすべて正常応答。組織名とIDは公開記録から除外した。

## MongoDB Atlasの構造

<figure class="learning-figure">
  <img src="{{ '/assets/images/mongodb-atlas-structure.png' | relative_url }}" alt="組織の中にプロジェクト、クラスター、データベース、コレクション、ドキュメントが順に含まれる階層図。右側に接続確認結果と学習キャラクター。" width="1448" height="1086" loading="lazy" decoding="async">
  <figcaption>図1：Atlasの管理階層とデータ構造。接続確認結果は2026年12月4日時点。学習用の概念図であり、実際にすべての階層が存在することを示すものではありません。</figcaption>
  <a class="figure-link" href="{{ '/assets/images/mongodb-atlas-structure.png' | relative_url }}">構造図を原寸で表示する（PNG・約1.6 MB）</a>
</figure>

外側から内側へ順に理解します。各親階層には複数の子要素が存在できます。

1. **Organization（組織）**：アクセス権限やプロジェクトを管理する最上位の単位。
2. **Project（プロジェクト）**：クラスターなどのリソースをまとめる管理単位。
3. **Cluster（クラスター）**：MongoDBが稼働する環境。
4. **Database（データベース）**：関連するコレクションをまとめる単位。
5. **Collection（コレクション）**：ドキュメントの集合。
6. **Document（ドキュメント）**：1件ごとのデータ。MongoDBではBSON形式で保存される。

上の実行結果のとおり、組織1件、プロジェクト0件、クラスター0件を取得しました。DBへの直接接続は未確認です。

## 学んだこと

Atlasの管理階層は組織 → プロジェクト → クラスター。クラスター内のデータベースやコレクションへの接続は管理APIの応答とは別に確認する必要がある。

今回、組織の情報を取得できたため、管理APIの読み取りアクセスは確認できた。ただし、対象アカウントの本人確認、認証方式、詳細な権限、プロジェクトが本当に存在しないのか権限によって見えないのか、DBへの直接接続は未確認。

## 安全性

Atlas側の書き込み、DB作成、アクセス設定変更、課金操作は一切行っていない。公開記録には組織名、組織ID、認証情報を掲載しない。

## 次のステップ

1. [Atlas管理画面](https://cloud.mongodb.com/) で対象組織とプロジェクトの有無・権限を確認する。
2. 練習用プロジェクトが必要なら、作成範囲と無料クラスターの条件を確認し、明示承認後に準備する。
3. クラスターとDBの接続、公式サンプルデータの検索・集計へ進む。

[ステップ1 初回体験](2026-12-04-first-test.html)
