# naopon-apps

Webアプリ開発の勉強用リポジトリ。
マイクロなアプリを作ってまとめていくリポジトリ。

### 大事なルール
**実装はAIに書かせず、自分の手で書く。** AIは質問・エラーの意味・レビュー・ヒントにだけ使う。

## 目標

- [ ] HTML / CSS / JavaScript の基礎を身につける
- [ ] Astro でアプリを作れるようになる
- [ ] 小さいアプリを 10 個完成させる

## 環境

- MacBook Air (M4)
- VS Code(AI補完オフ)
- Node.js（バージョンは `apps-room/.nvmrc`）/ Astro
- Git

## アプリ一覧

| # | アプリ | 内容 | 学んだこと | 状態 |
|---|--------|------|------------|------|
| 01 | [ごはんルーレット](./apps-room/src/pages/gohan-roulette/index.astro) | ボタンで晩ごはんを決める | | 🚧 作成中 |
| 02 | | | | 💭 予定 |

状態：💭 予定 / 🚧 作成中 / ✅ 完成

## 起動方法

```bash
cd apps-room
npm install
npm run dev
```

ブラウザで http://localhost:4321 を開く。

## ブランチ運用

```mermaid
gitGraph
    commit id: "init"
    branch develop
    checkout develop
    commit id: "開発の土台"

    branch feature/XXX
    checkout feature/XXX
    commit id: "機能追加"
    commit id: "レビュー対応"
    checkout develop
    merge feature/XXX

    branch fix/XXX
    checkout fix/XXX
    commit id: "バグ修正"
    checkout develop
    merge fix/XXX

    branch release/vX.Y.Z
    checkout release/vX.Y.Z
    commit id: "リリース準備"
    checkout main
    merge release/vX.Y.Z tag: "vX.Y.Z"

    checkout develop
    merge main id: "追従（リリース）"

    checkout main
    branch hotfix/XXX
    checkout hotfix/XXX
    commit id: "緊急修正"
    checkout main
    merge hotfix/XXX tag: "vX.Y.Z+1"

    checkout develop
    merge main id: "追従（hotfix）"
```

| ブランチ | 役割 | 切る元 | マージ先 |
|---|---|---|---|
| `main` | 公開する版 | - | - |
| `develop` | 開発中のものをまとめる | - | - |
| `feature/XXX` | 機能の追加・改善 | `develop` | `develop` |
| `fix/XXX` | バグの修正 | `develop` | `develop` |
| `release/vX.Y.Z` | リリースの準備 | `develop` | `main` |
| `snapshot/YYYY-MM-DD` | リリースせずに `main` へ反映 | `develop` | `main` |
| `hotfix/XXX` | `main` の緊急修正 | `main` | `main` |

- `XXX` は `アプリ名-内容` にする（例：`feature/gohan-roulette-edit-food`）。アプリに関係ない作業はアプリ名を省く
- `main` と `develop` には直接 push せず、必ず PR を通す
- `release` を `main` にマージしたら、そのコミットに `vX.Y.Z` のタグを付ける
- CI やドキュメントの変更など、リリースはしないが `main` に反映したいときは `snapshot/YYYY-MM-DD` を使う。タグは付けない（同じ日に2回目なら `snapshot/YYYY-MM-DD-2`）
- `main` に何か入ったら、`main` → `develop` の PR を作って追従する（マージ後にブランチが自動で消えるので、release / hotfix から develop へ直接は入れない）

  ```bash
  gh pr create --base develop --head main --title "mainの変更をdevelopに反映" --body "back-merge"
  ```

- PR はすべて **Create a merge commit** でマージする（squash や rebase は使わない）

## 学習ログ

新しい日付を上に追加していく。

### 2026-12-19

- **やったこと**：リポジトリのリポジトリの初期設定
- **詰まったこと**：Gitの設定などで少し調べた
- **わかったこと**：MacでのGit操作についてある程度わかった
- **次やること**：とりあえず一つAstroでアプリを作成する

## メモ・あとで調べる

- 

## 参考リンク

- [MDN Web Docs](https://developer.mozilla.org/ja/)
- [Astro ドキュメント](https://docs.astro.build/ja/)
