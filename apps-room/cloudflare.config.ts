import { defineConfig } from "cf/config";

// Cloudflare Workers の設定。
// apps-room はビルド時にすべてのページを HTML にする静的サイトなので、
// Worker のコード（entrypoint）は持たず、`npm run build` で出力された dist/ をそのまま配信する。
export default defineConfig({
  worker: {
    // Worker の名前。公開 URL（https://<name>.<サブドメイン>.workers.dev）にも使われる
    name: "naopon-apps",
    // Workers ランタイムの動作を固定する日付。上げるときは変更点を確認してから
    compatibilityDate: "2026-12-31",
  },
});
