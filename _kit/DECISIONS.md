# 決めること・考えることの現状

元メモ：`blog/.claude/個人サイト簡単制作キット.md`

| # | 項目 | 現状の案 | 状態 |
|---|---|---|---|
| 1 | エディタ | VS Code（無料・Copilot Free 内蔵・日本語情報が多い） | 仮決定 |
| 2 | 配布形態 | GitHub テンプレートリポジトリ（「Use this template」） | 仮決定 |
| 3 | 対象AI | AI非依存。`AGENTS.md` を正本、`CLAUDE.md` / `GEMINI.md` / `.github/copilot-instructions.md` は入口 | 決定 |
| 4 | 無料AIでの精度 | `eval-prompts.md` で検証（Copilot Free / Gemini CLI 無料枠） | 未検証 |
| 5 | ルールの範囲 | 自由：デザイン・ページ構成・文章。固定：技術・安全・書式（`AGENTS.md` 2〜3章） | 決定 |
| 6 | 公開先・ドメイン | 初回は無料サブドメインで公開。公開先は**作り手（利用者）が選ぶ**：GitHub Pages / Cloudflare / Vercel / Netlify の比較表＋選び方ヒント（`docs/publish.md`）、AIは publish-check で質問しながら補助。独自ドメインは任意・後から | 決定 |
| 7 | 安全性 | `AGENTS.md` 1章（載せない情報・作らない機能）＋ `npm run check`（機械チェック）＋目視チェックリスト | 初版 |
| 8 | 書き方支援 | skills：write-post（プレーンテキスト→MD）/ edit-profile（質問形式）/ customize-site / publish-check | 初版 |

## 未決・検討メモ
- skills の置き場所：`.claude/skills/` は Claude Code と VS Code Copilot（Agent Skills）が読む。読まないAI向けに `AGENTS.md` 5章に一覧とパスを記載
- Copilot Free の月間上限で、初回セットアップ〜記事1本まで完走できるか
- Node.js インストールの壁：Windows での PATH 問題の手順を足すか
- GitHub Pages：`base` 設定を避けるため、リポジトリ名 `ユーザー名.github.io` を必須に。ワークフローは `docs/hosting/github-pages.yml` に置き、選んだ人だけコピー（他の公開先で Actions 失敗通知が出ないように）
- 各サービスの画面手順は変わりやすい → 定期的に実機で確認
- 画像の Exif：現状は JPEG に Exif があれば警告のみ。自動削除スクリプトを入れるか（依存追加になる）
