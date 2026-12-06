// ===== サイトの基本設定 =====
// サイト名・ハンドルネーム・リンクはここだけで管理する。
// ※本名・住所・電話番号・メールアドレスは書かない（AGENTS.md「安全ルール」）

export const SITE = {
  // サイト名（タブ・ヘッダーに出る）
  name: "わたしのホームページ",
  // サイトの短い説明（検索結果に出る。1文）
  description: "作ったもの・書いたものを置いている個人サイトです。",
  // 作者の表示名（ハンドルネーム推奨）
  author: "ななし",
  // 公開URL（公開先が決まったら書く。例："https://example.com"）。未定なら空のまま
  url: "",
  // ヘッダーのメニュー（並び順そのまま表示）
  nav: [
    { label: "ホーム", href: "/" },
    { label: "プロフィール", href: "/about" },
    { label: "ブログ", href: "/blog" },
  ],
  // 外部リンク（SNSなど）。不要なら [] にする
  links: [
    // { label: "GitHub", href: "https://github.com/xxxx" },
  ] as { label: string; href: string }[],
  // ホームに出す新着記事の数
  recentPosts: 5,
};
