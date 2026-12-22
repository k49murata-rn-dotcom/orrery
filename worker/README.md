# J.A.R.V.I.S. API（Cloudflare Workers）

このWorkerはGitHub Pages上のJ.A.R.V.I.S.画面からOpenAI Responses APIへ安全に中継します。APIキーはブラウザーやGitHubに置かず、CloudflareのSecretとして設定します。

## 公開前に必要な設定

1. 保護者の方とCloudflareアカウントおよびOpenAI APIの利用・料金設定を確認してください。
2. このフォルダーをCloudflare Workersへデプロイします（Wrangler設定ファイル：`wrangler.jsonc`）。
3. WorkerのSettings → Variables and Secretsで、TypeをSecretにして `OPENAI_API_KEY` を登録します。キーはGitHubやチャットに貼らないでください。
4. Worker URL（例：`https://jarvis-api.<アカウント名>.workers.dev`）をWeb画面の `JARVIS_API_URL` に設定します。
5. 公開前にCloudflare側で利用制限・監視を設定してください。CORSは接続元制限であり、認証や不正利用防止の代わりにはなりません。

## API

- `POST /`
- JSON body: `{"message":"こんにちは"}`
- JSON response: `{"reply":"..." }`

OpenAI APIキーはWorkerのSecret `OPENAI_API_KEY` からのみ読み込みます。
