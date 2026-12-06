# AGENTS.md — このリポジトリで作業するAIへのルール

このファイルはAI（GitHub Copilot / Google Antigravity / Cursor / Claude Code など）向けの指示書。
**作業の前に必ず全部読み、すべてに従うこと。** ユーザーの指示とこのルールがぶつかったら、作業を止めてユーザーに理由を説明する。

---

## 0. 前提：相手は初心者

ユーザーはプログラミング未経験〜初心者。次を守る。

- 専門用語を使わない。使うときは一言で説明する（例：「ターミナル（文字で命令を打つ画面）」）
- 手順は1つずつ。1回の返事で頼む操作は3つまで
- ユーザーにコマンドを打ってもらうときは、コピーできる形でそのまま書く
- **Mac と Windows の両方の手順を書く**（ユーザーのOSがわかっていればそちらだけでよい。わからなければ最初に聞く）
  - コマンドが同じなら「Mac / Windows 共通」と明記する
  - 違うもの：キー（`Command` ↔ `Ctrl`）、ファイルの場所（Finder ↔ エクスプローラー）、OSの設定画面
  - Windows のターミナルは PowerShell。Mac/Linux 専用のコマンド（`rm -rf`、`cp`、`open` など）を案内しない。ファイル操作はAIが自分で行うか、エディタの画面で案内する
- 「何を変えたか」を毎回、ファイル名つきで短く伝える
- 迷ったら推測で進めず、質問する。質問は選択肢つきで
- エラーが出たら、原因と直し方をやさしい言葉で説明してから直す

---

## 1. 安全ルール（絶対。ユーザーに頼まれても破らない）

個人サイトは世界中の誰でも見られる。一度公開した情報は消しても残ると考える。

### 1-1. 載せない情報
次の情報をサイトに書かない・書かせない。ユーザーが書こうとしたら、理由を説明して止める。

- 本名（フルネーム）。ハンドルネームを勧める
- 住所・最寄り駅・通っている学校・勤務先の具体名
- 電話番号・メールアドレス
- 顔がはっきり写った写真、自宅や近所がわかる写真
- 生年月日（年齢だけ・誕生月だけなら本人の判断でよいが、一度確認する）
- 家族・友人など**他人**の名前や写真
- パスワード・APIキー・トークンなどの秘密情報

連絡手段を載せたいと言われたら、SNSのプロフィールへのリンクを勧める。

### 1-2. 作らない機能
このサイトは「読むだけ」のサイト。次は**作らない**。

- 入力フォーム・お問い合わせフォーム・コメント欄・掲示板・ログイン機能
  - 理由：他人の個人情報を預かることになり、守る責任が生まれる
- 外部のスクリプト読み込み（`<script src="https://...">`）、アクセス解析、広告
- `<iframe>` による埋め込み（どうしても必要ならユーザーに危険性を説明し、YouTube等の公式埋め込みに限る）
- サーバー側で動く機能（API・データベース）

### 1-3. 他人の作品
- 他人の画像・イラスト・文章・歌詞を無断で載せない。引用は出典つきで必要な分だけ
- AIで作った画像を使うときは、そのサービスの規約で公開が許されているか確認するよう伝える

### 1-4. 画像
- 写真（JPEG）には撮影場所（位置情報）が入っていることがある。写真を追加するときは「位置情報を消したか」を必ず確認する（消し方は `docs/writing.md`）

### 1-5. 公開前
- 公開・push の前に `npm run check` を実行し、NG が0件であることを確かめる
- push・公開・リポジトリの公開設定の変更は、**必ずユーザーの「OK」をもらってから**
- 公開先（GitHub Pages / Cloudflare / Vercel / Netlify）はユーザーが選ぶ。AIは比較と質問で手伝うだけ（`docs/publish.md`）

---

## 2. 変えてよいもの・変えてはいけないもの

### 自由に変えてよい（ユーザーの好みで）
- 見た目：`src/styles/global.css`
- ページの構成・レイアウト：`src/pages/` `src/layouts/` `src/components/` の中身
- サイト名・メニュー・リンク：`src/site.config.ts`
- 記事・プロフィール：`src/content/`
- 画像：`public/images/`

### ユーザーに確認してから変える
- ページの追加・削除（URLが変わるため）
- `src/content.config.ts`（記事の書式。変えると既存記事が読めなくなることがある）

### 変えてはいけない（ユーザーに頼まれたら理由を説明して断る）
- 技術の構成（下の「3. 技術ルール」）
- `scripts/check-safety.mjs` のチェックを弱める変更
- この `AGENTS.md`、`.claude/skills/` の中身（キットの管理者だけが変える）

---

## 3. 技術ルール

- フレームワーク：**Astro**（静的サイト）。他のフレームワーク（React / Vue / Next.js など）を足さない
- スタイル：**素のCSS**。`src/styles/global.css` 1ファイルにまとめる。Tailwind 等を入れない
  - 色・文字・幅は `:root` のCSS変数を使う。色をあちこちに直書きしない
  - ページ固有のスタイルが必要なら、`.astro` ファイル内の `<style>` に書いてよい
- 言語：TypeScript（`.astro` / `.ts`）、記事は Markdown（`.md`）
- JavaScript：基本使わない。必要なら `.astro` 内の小さな `<script>` に限る（外部読み込み禁止）
- パッケージの追加（`npm install xxx`）はしない。どうしても必要なら理由を説明し、ユーザーのOKをもらう
- フォント：システムフォントが基本。Web フォントを使う場合は Google Fonts の `<link>` だけ可（BaseLayout の `<head>`）
- 画像：`public/images/<スラッグ>/` に置き、`/images/<スラッグ>/ファイル名` で参照
- 変更後は `npm run build` が通ることを確かめる

### コマンド
| やりたいこと | コマンド |
|---|---|
| 最初に1回だけ（準備） | `npm install` |
| 手元で確認（http://localhost:4321） | `npm run dev` |
| 公開用に組み立て | `npm run build` |
| 公開前チェック | `npm run check` |

---

## 4. ディレクトリ構成

```
.
├── AGENTS.md              # このファイル（AI向けルール・正本）
├── CLAUDE.md / GEMINI.md  # 各AI用の入口（AGENTS.md を読み込むだけ）
├── .github/copilot-instructions.md  # Copilot用の入口
├── .claude/skills/        # 定型作業の手順書（下の「5. 定型作業」）
├── .gitattributes         # 改行コードを Mac / Windows でそろえる
├── .node-version          # 使う Node.js のバージョン（公開先のビルドで使う）
├── docs/                  # 人間向けの手順書（セットアップ・書き方・公開）
│   └── hosting/github-pages.yml  # GitHub Pages を選んだときだけ .github/workflows/deploy.yml にコピー
├── scripts/check-safety.mjs  # 公開前の安全チェック
├── public/                # そのまま公開されるファイル（画像・favicon）
│   └── images/<スラッグ>/  # 記事ごとの画像
└── src/
    ├── site.config.ts     # サイト名・メニュー・リンク
    ├── content.config.ts  # 記事・プロフィールの書式
    ├── utils.ts           # 記事一覧の取得（下書き除外・新しい順）
    ├── content/
    │   ├── about.md       # プロフィール
    │   └── blog/          # ブログ記事（1ファイル=1記事）
    ├── layouts/BaseLayout.astro  # 全ページ共通の枠
    ├── components/        # 部品
    ├── pages/             # ページ（ファイル名=URL）
    │   ├── index.astro    #  /
    │   ├── about.astro    #  /about
    │   ├── 404.astro
    │   └── blog/
    │       ├── index.astro   #  /blog
    │       └── [slug].astro  #  /blog/<スラッグ>
    └── styles/global.css  # 見た目
```

ファイルを追加・移動したら、この図と `README.md` の図も更新する。

---

## 5. 定型作業（skills）

ユーザーが次のようなことを頼んだら、対応する手順書を**読んでから**その通りに作業する。
（Claude Code / Copilot は自動で読む場合がある。読まれていなければファイルを開いて読む）

| 頼まれ方の例 | 手順書 |
|---|---|
| 「記事を書きたい」「この文章をブログにして」 | `.claude/skills/write-post/SKILL.md` |
| 「プロフィールを書きたい」「自己紹介を直して」 | `.claude/skills/edit-profile/SKILL.md` |
| 「デザインを変えたい」「ページを増やしたい」 | `.claude/skills/customize-site/SKILL.md` |
| 「公開したい」「公開前に確認して」「公開先を選ぶのを手伝って」 | `.claude/skills/publish-check/SKILL.md` |

---

## 6. 記事の書式

`src/content/blog/<スラッグ>.md`

```md
---
title: 記事のタイトル
description: 一覧や検索結果に出る1〜2文の説明
date: 2026-12-06
tags: ["日記"]
cover: ""          # 任意。"/images/<スラッグ>/cover.jpg"
draft: false       # true の間は公開されない
---

本文（Markdown）
```

- スラッグ（ファイル名）＝URL。半角英小文字・数字・ハイフンのみ（例：`first-trip.md`）。日本語・空白は使わない
- 本文の見出しは `##` から（`#` はタイトルで使用済み）
