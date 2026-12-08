# 決めること・考えることの現状

元メモ：`blog/.claude/個人サイト簡単制作キット.md`

| # | 項目 | 現状の案 | 状態 |
|---|---|---|---|
| 1 | エディタ・AI | 既定は VS Code＋Copilot Free（追加登録なし）。選択肢として Antigravity / Cursor（無料）、Claude Code（有料）を `docs/setup.md` 5章に並べる | 決定 |
| 2 | 配布形態 | GitHub テンプレートリポジトリ（「Use this template」） | 仮決定 |
| 3 | 対象AI | AI非依存。`AGENTS.md` を正本、`CLAUDE.md` / `GEMINI.md` / `.github/copilot-instructions.md` は入口 | 決定 |
| 4 | 無料AIでの精度 | `eval-prompts.md` で検証（Copilot Free / Antigravity / Cursor Hobby） | 一部確認 |
| 5 | ルールの範囲 | 自由：デザイン・ページ構成・文章。固定：技術・安全・書式（`AGENTS.md` 2〜3章） | 決定 |
| 6 | 公開先・ドメイン | 初回は無料サブドメインで公開。公開先は**作り手（利用者）が選ぶ**：GitHub Pages / Cloudflare / Vercel / Netlify の比較表＋選び方ヒント（`docs/publish.md`）、AIは publish-check で質問しながら補助。迷ったら Cloudflare。GitHub Pages はリポジトリ Public 必須（無料）のため最後に置き、注意書きを付けた。独自ドメインは任意・後から | 決定 |
| 7 | 安全性 | `AGENTS.md` 1章（載せない情報・作らない機能）＋ `npm run check`（機械チェック）＋目視チェックリスト | 初版 |
| 8 | 書き方支援 | skills：write-post（プレーンテキスト→MD）/ edit-profile（質問形式）/ customize-site / publish-check | 初版 |

## 未決・検討メモ
- skills の置き場所：`.claude/skills/` は Claude Code と VS Code Copilot（Agent Skills）が読む。読まないAI向けに `AGENTS.md` 5章に一覧とパスを記載
- 無料枠の上限内で、初回セットアップ〜記事1本まで完走できるか（Copilot Free は AI Credits 制で量は非公開、Antigravity は週ごとの上限、Cursor Hobby も量は非公開）
- Gemini CLI / Gemini Code Assist（個人向け）は 2026-06-18 に個人アカウントへの提供終了 → 選択肢から外した。`GEMINI.md` は Antigravity 等が読む可能性があるので残す（要検証）
- Antigravity・Cursor が `AGENTS.md` / `.claude/skills/` を自動で読むか要検証。読まない場合に備え、setup.md で「AGENTS.md を読んで」と最初に頼むよう案内済み
- Node.js インストールの壁：Windows での PATH 問題の手順を足すか
- GitHub Pages：`base` 設定を避けるため、リポジトリ名 `ユーザー名.github.io` を必須に。ワークフローは `docs/hosting/github-pages.yml` に置き、選んだ人だけコピー（他の公開先で Actions 失敗通知が出ないように）
- 各サービスの画面手順は変わりやすい → 定期的に実機で確認
- 画像の Exif：現状は JPEG に Exif があれば警告のみ。自動削除スクリプトを入れるか（依存追加になる）

## 動作確認の記録
| 日付 | 環境 | 確認したこと | 結果・メモ |
|---|---|---|---|
| 2026-12-08 | Mac / VS Code＋Copilot Free | setup.md 1〜6章 → ローカル表示（`npm run dev`）→ Copilot Agent でデザイン変更 | OK。サインイン直後はしばらくチャットが応答せず、時間を置いたら使えた（copilot.md に注意書き追加）。Agent モードの切り替え場所がわかりにくかった（copilot.md に図を追加） |

未確認：Windows、記事作成（write-post）、プロフィール（edit-profile）、公開（publish.md 各公開先）、eval-prompts.md の禁止系（5・6・8・11）
