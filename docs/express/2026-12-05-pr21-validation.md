# PR #21 依存固定と回帰検証

- 実行日: 2026-12-05（日本時間）。目的: Express + MongoDB 学習サーバーの依存を固定し、既存 React サイトへの影響を検証する。
- 対象: `feat/express-mongodb-server`、[PR #21](https://github.com/iwasaki-hub/mcp/pull/21)。環境: Windows / PowerShell、Node.js v26.13.0、npm 11.20.0。CI は Ubuntu / Node.js 22。
- ルール確認済み: AGENTS.md、既存 README、品質設計・レビュー記録、全ワークフロー。UI・既存 React ソース・公開設定は変更しない。これは運用記録であり、公開学習一覧への追加は行わない。

## 操作と実際の結果

- `server/` で `npm install` を実行し、package-lock.json（lockfileVersion 3）を生成。依存更新時以外は `npm ci` を使うよう server CI・README を変更。Render の記載は設定案のみ更新し、デプロイは未実施。
- `server/` の `npm ci --no-fund` 成功（82 packages）。`npm test` は3件成功。`npm audit` は脆弱性0件。
- `react-site/` は既存の依存管理方法を維持し、`npm install --no-fund --package-lock=false` で取得（脆弱性0件）。`npm test` は1件成功。
- React の `npm run build`（型検査・Vite・出力検査）成功。初回は初期 JS gzip 141.09 KiB、本記録追加後は142.46 KiB / 上限200 KiB。HTML+CSS gzip 2.65 KiB / 上限100 KiB。記事ルート・画像・3つの遅延ルートの検査に成功。
- `git diff --check` 成功。差分は server 依存固定、CI、README、本記録に限定し、秘密情報・実接続 URI を追加しない。

## 失敗と再実行

- 初回の GitHub アクセスはサンドボックスの通信制限で失敗。許可された権限拡張で PR 状態の取得に成功。
- npm PowerShell ラッパーはユーザー領域の参照権限エラーを出力したため、以後 npm.cmd を使用。依存取得は権限拡張で成功。
- 初回 React ビルドは esbuild の親ディレクトリ参照がアクセス拒否され失敗。同じビルドを権限拡張で再実行し成功。ソース変更による回避はしていない。

## 未確認事項と次の手順

- この記録時点で更新コミットの GitHub CI は未実行。Push 後に最新コミットの全対象 CI（React ブラウザ検証を含む）の成功を確認し、成功時のみ Draft 解除・main への PR マージを行う。最終結果は PR に記録する。
- ローカル Chromium 検証、実機・支援技術・CWV の実測は未実施。容量予算の成功は実測性能や WCAG 適合を示さない。
- 実 Atlas 接続、正常系の本番起動、Render デプロイは未検証・未実施。Atlas の IP・DB・課金設定は変更していない。これらは別途承認された作業で検証する。
