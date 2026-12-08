# 公開する

最初は**無料のURL**（例：`my-site.pages.dev`）で公開する。独自ドメイン（`xxx.com` など）は、あとから欲しくなったら買えばよい。

## 0. 公開前に必ず

ターミナルで次を打つ（Mac / Windows 共通）。

```
npm run check
```

NG が0件になってから公開する。AIに「公開前に確認して」と頼むと、チェックリストも一緒に確認してくれる。

---

## 1. 公開先を選ぶ

4つの中から**自分で選ぶ**。どれも無料で、GitHub に送る（push）と自動でサイトが更新される。
**迷ったら Cloudflare**（リポジトリを非公開のまま使え、あとで独自ドメインも同じ場所で買える）。
AIに「公開先を選ぶのを手伝って」と頼むと、質問しながら一緒に考えてくれる。

| 公開先 | 無料のURL | 必要なアカウント | あとで独自ドメインを買うとき | 気をつけること |
|---|---|---|---|---|
| **Cloudflare**（迷ったらこれ） | `好きな名前.pages.dev` | GitHub＋Cloudflare | 同じ画面で買える（原価で安い） | 管理画面の機能が多く、少し迷いやすい |
| **Netlify** | `好きな名前.netlify.app` | GitHub＋Netlify | 同じ画面で買える | 無料枠は月ごとの上限あり（個人サイトなら普通は足りる） |
| **Vercel** | `好きな名前.vercel.app` | GitHub＋Vercel | 同じ画面で買える | 無料プランは**趣味（非商用）のみ**。広告収入や仕事の受付に使うなら不可 |
| **GitHub Pages** | `ユーザー名.github.io` | GitHub だけ | 他の会社で買い、設定でつなぐ | **リポジトリを公開（Public）にする必要がある**（下の注意）。URLに GitHub のユーザー名が出る |

### GitHub Pages の注意：リポジトリが丸ごと公開される
無料で GitHub Pages を使うには、リポジトリを Public（誰でも見られる状態）にする必要がある。
- 公開されたサイトだけでなく、**下書き（`draft: true`）の記事、消したつもりの文章（変更の履歴）、メモ**まで誰でも読める
- 一度 Public にすると、その間にコピーされたものは取り消せない
- リポジトリを非公開（Private）のまま使うには GitHub の有料プランが必要

「アカウントを増やしたくない」以外に理由がなければ、他の3つを選ぶ方が安心。

### 選び方のヒント
- **リポジトリの中身（下書き・履歴）を他人に見られたくない** → GitHub Pages 以外
- **いずれ独自ドメインを買うかも** → Cloudflare / Netlify / Vercel（買うのも管理も1か所で済む）
- **サイトでお金を稼ぐかも**（広告・仕事の依頼など） → Vercel 以外
- **アカウントをどうしても増やしたくない** → GitHub Pages（上の注意を読んだうえで）

選んだら、下の該当する手順だけやる。

---

## 2-A. Cloudflare

1. https://dash.cloudflare.com/sign-up でアカウントを作る
2. 左メニュー「Workers & Pages」→「作成（Create）」
   - **Pages** を選ぶ（Workers が先に出たら「Pages」タブや「Pages をお探しですか？」のリンクから）→「Git に接続」
3. GitHub と連携し、自分のリポジトリを選ぶ
4. 設定画面で入力する
   - プロジェクト名：これが URL になる（`プロジェクト名.pages.dev`）。半角英小文字・ハイフン
   - フレームワーク プリセット：**Astro**
   - ビルドコマンド：`npm run build`
   - ビルド出力ディレクトリ：`dist`
5. 「保存してデプロイ」→ 数分で `https://プロジェクト名.pages.dev` で見られる

## 2-B. Netlify

1. https://app.netlify.com/signup で「GitHub」からアカウントを作る
2. 「Add new site（Add new project）」→「Import an existing project」→ GitHub → 自分のリポジトリ
3. 設定を確認する（自動で入っていることが多い）
   - Build command：`npm run build`
   - Publish directory：`dist`
4. 「Deploy」→ 公開後、「Site configuration」→「Change site name」で URL（`名前.netlify.app`）を好きな名前にする

## 2-C. Vercel

1. https://vercel.com/signup で「Continue with GitHub」からアカウントを作る（Hobby プランを選ぶ）
2. 「Add New…」→「Project」→ 自分のリポジトリの「Import」
3. Project Name：これが URL になる（`名前.vercel.app`）
   - Framework Preset は **Astro** が自動で選ばれる。他はそのまま
4. 「Deploy」→ 数分で公開される

## 2-D. GitHub Pages

1. **リポジトリの名前を `ユーザー名.github.io` にする**
   - GitHub のリポジトリのページ →「Settings」→ 一番上の「Repository name」を変えて「Rename」
   - 例：ユーザー名が `nanashi` なら `nanashi.github.io`
   - ※この名前以外だと URL が `ユーザー名.github.io/リポジトリ名/` になり、サイト内のリンクが壊れる
2. **リポジトリを公開（Public）にする**（無料プランは Public のみ）
   - 「Settings」→ 一番下「Danger Zone」→「Change visibility」→ Public
   - ※下書き（`draft: true`）の記事も GitHub 上では誰でも読める。見られて困るものは置かない
3. **自動公開の設定ファイルを置く**：AIに「GitHub Pages で公開する設定をして」と頼む
   - AI は `docs/hosting/github-pages.yml` を `.github/workflows/deploy.yml` にコピーする
4. **GitHub 側の設定**：「Settings」→ 左の「Pages」→「Source」を **GitHub Actions** にする
5. 変更を push する → 数分後に `https://ユーザー名.github.io` で見られる
   - 進み具合はリポジトリの「Actions」タブで見られる（緑のチェック＝成功）

※各サービスの画面の文言は変わることがある。見つからなければ、画面をAIに見せて聞く。

---

## 3. 公開できたら

1. `src/site.config.ts` の `url` に公開URLを書く（例：`url: "https://my-site.pages.dev"`）
2. もう一度 push する

以降は、記事を書いて push するたびに自動でサイトが更新される。

---

## 4. 独自ドメインがほしくなったら（任意）

- 費用は年に千〜数千円。2年目以降の更新料も確認する
- 登録者情報（住所・氏名）が**公開されない**ところで買う（「WHOIS情報公開代行」「WHOISプライバシー」）
- 公開先と同じサービスで買うと設定が簡単（GitHub Pages の場合は Cloudflare などで買ってつなぐ）
- 設定方法は公開先の公式ヘルプを見るか、AIに「独自ドメインを設定したい」と頼む
- ドメインを変えたら `src/site.config.ts` の `url` も変える
