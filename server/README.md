# Express + MongoDB 学習サーバー

2026-12-05。目的: Atlas への直接接続を学ぶ。Node.js 22.16 以上、Express 5、Mongoose 8。
既存 React サイトとは独立。CRUD・認証付き API・CORS は今回対象外。

## ローカル起動

```sh
cd server
npm install
cp .env.example .env
npm test
npm start
```

.env に学習専用 DB ユーザーの URI をローカルで設定する。実際の URI は Git・ログに保存しない。
接続元 IP の許可が必要。全 IP 許可は避ける。起動時に DB 接続が失敗すると終了する。
GET / は稼働確認、GET /health はドライバーの接続状態に応じて 200/503 を返す（実クエリによる検証ではない）。

## Render 設定案（未実施）

Root Directory: server、Build: npm install、Start: npm start、Health Check: /health。
MONGODB_URI は Render の秘密環境変数に設定。送信元 IP 範囲は別途承認後に Atlas へ登録する。
ロックファイルはローカルの npm レジストリ接続不可のため未生成。CI で依存取得・監査・テストを実施し、マージ前に lockfile を生成・確認して npm ci に切り替えること。

## 検証範囲

CI は DB 不要の HTTP テストと起動失敗テスト。実 Atlas 接続・Render デプロイ・IP 設定は未実施。
