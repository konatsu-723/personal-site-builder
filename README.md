# 個人サイト簡単制作キット

ブログ記事やプロフィールが置ける、ひと昔前の「ホームページ」みたいな個人サイトを、AIと一緒に作るためのキット。

## できること
- ホーム・プロフィール・ブログのある個人サイト
- 書いたメモをAIが記事の形に整えてくれる
- デザイン・ページ構成は自由に変えられる（AIに「〇〇っぽくして」と頼む）
- 個人情報の載せすぎを防ぐ安全ルールとチェック付き

## 必要なもの
- パソコン（Mac / Windows）
- GitHub アカウント（無料）
- ネットで調べたり、AIに質問したりできること

## はじめ方
1. [docs/setup.md](docs/setup.md) の通りに準備する（Copilot の使い方は [docs/copilot.md](docs/copilot.md)）
2. AI に「プロフィールを書きたい」と話しかける
3. AI に「記事を書きたい」と話しかける（[docs/writing.md](docs/writing.md)）
4. 公開先を選んで公開する（[docs/publish.md](docs/publish.md)）。最初は無料のURLでOK

## コマンド
| やりたいこと | コマンド |
|---|---|
| 最初に1回だけ | `npm install` |
| 手元で確認 | `npm run dev` → http://localhost:4321 |
| 公開前チェック | `npm run check` |

## ディレクトリ構成
```
.
├── AGENTS.md              # AI向けのルール（正本）
├── CLAUDE.md / GEMINI.md  # 各AI用の入口（AGENTS.md を読み込む）
├── .github/copilot-instructions.md  # Copilot用の入口
├── .claude/skills/        # AIの定型作業の手順書（記事・プロフィール・デザイン・公開チェック）
├── .gitattributes         # 改行コードを Mac / Windows でそろえる
├── .node-version          # 使う Node.js のバージョン
├── docs/                  # 人間向けの手順書
│   ├── copilot.md         # GitHub Copilot の使い方
│   └── hosting/           # 公開先ごとの設定ファイル（GitHub Pages 用）
├── scripts/check-safety.mjs  # 公開前の安全チェック
├── public/                # 画像など、そのまま公開されるファイル
└── src/
    ├── site.config.ts     # サイト名・メニュー・リンク
    ├── content/about.md   # プロフィール
    ├── content/blog/      # ブログ記事
    ├── pages/             # ページ（ファイル名＝URL）
    ├── layouts/ components/  # 共通の枠・部品
    └── styles/global.css  # 見た目
```

## ルールの考え方
- **自由**：デザイン・ページ構成・文章
- **固定**：技術構成・安全ルール・記事の書式
詳しくは [AGENTS.md](AGENTS.md)。
