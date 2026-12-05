# Express + MongoDB 学習サーバー

2026-12-05。目的: Atlas への直接接続を学ぶ。Node.js 22.16 以上、Express 5、Mongoose 8。
既存 React サイトとは独立。CRUD・認証付き API・CORS は今回対象外。

## ローカル起動

```sh
cd server
npm ci
cp .env.example .env
npm test
npm start
```

.env に学習専用 DB ユーザーの URI をローカルで設定する。実際の URI は Git・ログに保存しない。
接続元 IP の許可が必要。全 IP 許可は避ける。起動時に DB 接続が失敗すると終了する。
GET / は稼働確認、GET /health はドライバーの接続状態に応じて 200/503 を返す（実クエリによる検証ではない）。

## Render 設定案（未実施）

Root Directory: server、Build: npm ci、Start: npm start、Health Check: /health。
MONGODB_URI は Render の秘密環境変数に設定。送信元 IP 範囲は別途承認後に Atlas へ登録する。
package-lock.json を管理し、ローカルと CI は npm ci で固定された依存を取得する。依存更新時は npm install でロックファイルを更新し、差分・監査・テストを確認する。

## 検証範囲

CI は DB 不要の HTTP テストと起動失敗テスト。実 Atlas 接続・Render デプロイ・IP 設定は未実施。
