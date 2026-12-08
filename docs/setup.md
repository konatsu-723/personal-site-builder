# はじめての準備（セットアップ）

所要時間：30分〜1時間。上から順にやる。わからなくなったら、ここまでの画面をAIに見せて聞く。
手順が Mac と Windows で違うところは、両方書いてある。自分のパソコンの方だけやればよい。

## 1. 必要なものをインストールする

| 名前 | 何をするもの | 入手先 |
|---|---|---|
| VS Code | 文章やコードを書くアプリ（エディタ） | https://code.visualstudio.com/ |
| Git | 変更の記録・送信をする道具 | 下を参照 |
| Node.js（LTS版） | サイトを組み立てる道具 | https://nodejs.org/ |

- どれも無料。インストール中の質問は、基本的に初期設定のまま「次へ」でよい
- Node.js は「LTS」と書かれた方を選ぶ

### Git の入れ方
- **Mac**：何もしなくてよい。あとで Git が必要になったとき「コマンドライン・デベロッパ・ツールをインストールしますか？」と聞かれたら「インストール」を押す
- **Windows**：https://git-scm.com/downloads/win から「Git for Windows」を入れる。質問はすべて初期設定のまま「Next」

### インストールできたか確かめる
VS Code を開き、ターミナル（文字で命令を打つ画面）を出す。

| | ターミナルの出し方 |
|---|---|
| Mac | VS Code のメニュー「ターミナル」→「新しいターミナル」 |
| Windows | VS Code のメニュー「ターミナル」→「新しいターミナル」（メニューが見えなければ左上の「≡」から） |

次を1行ずつ打つ（Mac / Windows 共通）。バージョンの数字が出ればOK。

```
node -v
```
```
git -v
```

数字が出ずにエラーになったら、VS Code をいったん全部閉じて開き直す。それでもだめならパソコンを再起動する。

## 2. GitHub アカウントを作る

https://github.com/ で無料アカウントを作る。
- ユーザー名はサイトのURLに出ることがある。**本名を避けた**ハンドルネームがおすすめ

## 3. キットをコピーする

キットを丸ごとコピーして、自分の GitHub に「リポジトリ」（サイトのファイル一式を置く場所）を作る。

1. GitHub にサインインした状態で、次のURLを開く（「Create a new repository」という画面が出る）
   - https://github.com/konatsu-723/personal-site-builder/generate
   - うまく開けないときは、キットのページ https://github.com/konatsu-723/personal-site-builder を開き、ファイル一覧の右上にある緑の **「Use this template」** ボタン →「Create a new repository」
2. 画面で入力する
   - **Repository name**：好きな名前（例：`my-site`）。半角英数字とハイフン
     - GitHub Pages で公開する予定なら `ユーザー名.github.io` にしておく（`docs/publish.md` 2-D）
   - **Public / Private**：**Private** にする（中身を自分だけが見られる）。Public にするのは GitHub Pages で公開すると決めている人だけ（`docs/publish.md` の注意を読んでから）
   - 他はそのまま
3. 緑の **「Create repository」** を押す → 自分のリポジトリのページが開く
4. そのページの緑の **「Code」** ボタン → 表示された URL（`https://github.com/…`）の横のコピーボタンを押す

## 4. VS Code で開く

1. VS Code を開く
2. 左の「ソース管理」アイコン →「リポジトリのクローン」→ さっきの URL を貼る
3. 保存場所を選ぶ → 「開く」
   - 保存場所のおすすめ：Mac は「書類」、Windows は「ドキュメント」
   - **Windows の注意**：OneDrive の中のフォルダは避ける（同期のせいでエラーになることがある）
4. GitHub へのサインインを求められたら、ブラウザでサインインして許可する
5. 右下に「おすすめの拡張機能をインストールしますか？」と出たら「インストール」

## 5. AI を使えるようにする

ファイルを直接編集できるAIを1つ選ぶ。どれを使っても、AIはこのキットのルール（`AGENTS.md`）に従って動く。
迷ったら **GitHub Copilot**（追加の登録もインストールも要らない）。

| AI | 料金 | 必要なもの | 気をつけること |
|---|---|---|---|
| **GitHub Copilot**（おすすめ） | 無料プランあり | GitHub アカウント（作成済み） | VS Code に最初から入っている。無料分を使い切ったら翌月まで待つ |
| **Google Antigravity** | 無料プランあり | Google アカウント | VS Code とは別のエディタ（見た目・操作はほぼ同じ）。無料分は週ごとに回復 |
| **Cursor** | 無料プランあり | Cursor アカウント | VS Code とは別のエディタ（見た目・操作はほぼ同じ）。無料分は少なめ |
| **Claude Code** | 有料（月額） | Claude の有料プラン | 手順書（skills）を一番うまく使える。お金をかけてよい人向け |

- 無料分の量や条件は各サービスがよく変える。最新の情報は公式サイトで確認する
- 無料分が尽きたら、別のAIに乗り換えて続けてもよい（ルールはどのAIでも同じ）
- ChatGPT・Gemini・Claude などのブラウザで使うチャットは、ファイルを直接編集できない。文章を整えてもらい、自分で貼り付ける使い方ならできる

### A. GitHub Copilot
**[docs/copilot.md](copilot.md)** の通りにやる（画面の開き方・サインイン・Agent モード・作業の確認のしかた）。

### B. Google Antigravity
1. https://antigravity.google/ からダウンロードしてインストールし、Google アカウントでサインインする
2. 4章の VS Code の代わりに Antigravity で、同じようにリポジトリをクローンして開く
3. 以降の手順の「VS Code」は「Antigravity」と読み替える

### C. Cursor
1. https://cursor.com/ からダウンロードしてインストールし、アカウントを作る（無料の Hobby プラン）
2. 4章の VS Code の代わりに Cursor で、同じようにリポジトリをクローンして開く
3. チャット欄（Agent）を使う。以降の手順の「VS Code」は「Cursor」と読み替える

### D. Claude Code
1. https://claude.com/product/claude-code の案内に沿って有料プランに登録し、VS Code 拡張機能「Claude Code」を入れる
2. VS Code のサイドバーから Claude Code を開いてサインインする

### はじめの一言（どのAIでも共通）
チャットにこう送る。

> パソコンは Mac（または Windows）です。AGENTS.md を読んで、このサイトについて説明して。

- ルールを自動で読むAIが多いが、念のため最初に「AGENTS.md を読んで」と頼んでおくと確実
- 記事やプロフィールの作業を頼むときに、手順書を使っていないようなら「`.claude/skills/write-post/SKILL.md` を読んでから進めて」のように頼む（一覧は `AGENTS.md` の5章）

## 6. 手元でサイトを表示する

ターミナルを開き（1章の表を参照）、1行ずつ打つ。コピーして貼ればよい（Mac / Windows 共通）。

```
npm install
```
（最初の1回だけ。数分かかることがある）

```
npm run dev
```

表示された `http://localhost:4321` をブラウザで開くと、自分のサイトが見える。

| | 止め方 |
|---|---|
| Mac | ターミナルで `Control + C` |
| Windows | ターミナルで `Ctrl + C`（「バッチ ジョブを終了しますか」と聞かれたら `Y` → Enter） |

### Windows でエラーが出たとき
`このシステムではスクリプトの実行が無効になっているため…` と出たら、次を1回だけ打ってから、もう一度 `npm install` する。

```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

（確認されたら `Y` → Enter。自分のアカウントだけで、ダウンロードした命令ファイルの実行を許可する設定）

## よく使うキー

| 操作 | Mac | Windows |
|---|---|---|
| 保存 | `Command + S` | `Ctrl + S` |
| コピー / 貼り付け | `Command + C` / `Command + V` | `Ctrl + C` / `Ctrl + V` |
| ターミナルに貼り付け | `Command + V` | `Ctrl + V`（効かなければ右クリック） |
| AIのチャットを開く | `Control + Command + I` | `Ctrl + Alt + I` |
| VS Code の機能を探す | `Command + Shift + P` | `Ctrl + Shift + P` |

## 次にやること

準備はここまで。あとは **AIのチャットにやりたいことを伝えるだけ** でよい。
AIがこのキットの手順書を読んで、質問しながら一緒に進めてくれる。

| やりたいこと | AIへの伝え方（例） | 詳しい説明 |
|---|---|---|
| プロフィールを書く | 「プロフィールを書きたい」 | — |
| 記事を書く | 「記事を書きたい」（書きたいことのメモも一緒に貼る） | [記事の書き方](writing.md) |
| 見た目を変える | 「デザインを変えたい」「〇〇っぽい雰囲気にしたい」 | — |
| ページを増やす | 「〇〇のページを増やしたい」 | — |
| 公開する | 「公開したい」 | [公開する](publish.md) |

- 言い方は自由。上の通りでなくても伝わる
- AIが手順書を使っていないようなら、「AGENTS.md の手順書を使って」と付け足す
