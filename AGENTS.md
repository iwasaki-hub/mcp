# MCP 記録ルール

- 日本語の Markdown でサービス別に `docs/<service>/` に記録する。
- 実行日、目的、環境、操作、実際の結果、未確認事項、次の手順を記載する。
- 実行済み・未実行・推測を区別する。失敗も記録する。
- 公開リポジトリのため、秘密鍵、トークン、接続文字列、個人情報、非公開データを保存しない。
- 初回は読み取り専用を優先する。DB変更、課金、公開設定変更には個別承認が必要。
- 既存記録を尊重し、作業ブランチとPRで変更する。mainへの直接pushは禁止。
- 2026-12-04 のユーザー承認に基づき、このリポジトリの通常の記録・文書更新は、PR作成後に差分・必要な検証・必須チェックを確認し、問題がなければ追加確認なしでマージする。競合、チェック失敗、権限不足、機密情報や重大な変更がある場合は停止する。

## GitHub Pages

- 公開用の学習記録には YAML front matter (`layout: record`, `title`, `learning_record: true`, `service`, `record_date`, `summary`, `status`) を付ける。トップページは自動で一覧化する。
- 公開前にリンク、HTML構造、モバイル表示、キーボード操作、秘密情報の混入を確認する。実施できない検証は明記する。
- 次の学習内容が変わったら index.html の案内も更新する。

## Webデザイン共通ルール

- 採用版 v1.0.0、固定SHA c5106e9285fb48eb2e2feabab7ae8504bf14a853。Web UI作業開始時に[固定索引](https://github.com/iwasaki-hub/codex-tips/blob/c5106e9285fb48eb2e2feabab7ae8504bf14a853/rules/web-design/README.md)と[AI運用](https://github.com/iwasaki-hub/codex-tips/blob/c5106e9285fb48eb2e2feabab7ae8504bf14a853/rules/web-design/AI.md)を読み、適用IDと検証方法を確認する。
- [プロジェクト設定・設計書](quality/web-design.md)と[UIレビュー・PRチェック](quality/web-review.md)を更新する。WCAG 2.2 AAを目標とするが、適合は検証なしに表明しない。
- 必須項目がFAILまたは未確認の場合は自動マージを停止する。例外は責任者の明示承認を必要とする。
