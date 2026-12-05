---
layout: record
title: MongoDB Atlas データベースユーザーと権限
learning_record: true
service: MongoDB Atlas
record_date: 2026-12-05
summary: 学習専用と全一般DB用のユーザーを作成し、権限の違いを確認。
status: 作成・設定確認済み
---

## 学習目的

データベースユーザーとAtlas管理者の違い、最小権限の原則を理解する。

![学習専用ユーザーは独自DBだけ、全一般DB用ユーザーは独自DBとサンプルDBを読み書きできる権限比較図。](/mcp/assets/images/mongodb-user-permissions.png)

[権限比較図を原寸で表示する（PNG）](/mcp/assets/images/mongodb-user-permissions.png)

図は2026年12月5日の学習用概念図。図中の「すべてのDB」は一般データベースを指し、admin、local、configなどのシステム領域への無制限アクセスを意味しない。

## 権限の比較

| 項目 | 学習専用 | 全一般DB用 |
| --- | --- | --- |
| ロール | readWrite | readWriteAnyDatabase |
| 独自学習DB | 読み書き可 | 読み書き可 |
| 公式サンプルDB | 権限なし | 読み書き可 |
| Atlas管理者 | なし | なし |

両者とも対象の無料学習クラスターに限定。通常のCRUDには学習専用ユーザーを優先する。広い権限を持つユーザーではサンプルデータの誤更新・削除にも注意する。

## MCP実践結果（2026年12月5日）

- atlas_create_db_user で2種類のユーザーを作成。パスワードは自動生成。
- atlas_list_db_users で2件の登録、ロール、クラスター制限を確認。
- atlas_inspect_access_list でIPアクセスリストに変更がないことを確認。
- 既存データへの書き込み、課金変更は実施していない。

ネットワークアクセス許可とDB認証・認可は別の仕組み。権限の設定確認は実際のログイン成功を保証しない。

## 未確認事項と次の学習

新規ユーザーでの直接接続、許可・拒否の実操作テストは未実施。次は独自DBのCRUDを最小権限で学習する。認証情報は公開記録に保存しない。
