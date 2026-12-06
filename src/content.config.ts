// ===== 記事・プロフィールの書式（frontmatter）の定義 =====
// ここを変えると既存の記事が読めなくなることがある。AIは勝手に変えない（AGENTS.md）
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// ブログ記事：src/content/blog/<スラッグ>.md（1ファイル=1記事）
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(""),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).optional().default([]),
    // 画像は public/images/<スラッグ>/ に置いて "/images/<スラッグ>/xxx.jpg" と書く
    cover: z.string().optional().default(""),
    // true の間は公開されない（npm run dev では見える）
    draft: z.boolean().optional().default(false),
  }),
});

// プロフィール：src/content/about.md（1ファイルだけ）
const about = defineCollection({
  loader: glob({ pattern: "about.md", base: "./src/content" }),
  schema: z.object({
    title: z.string().optional().default("プロフィール"),
    // 自己紹介の一言（ホームにも出る）
    catchphrase: z.string().optional().default(""),
    // アイコン画像（public/images/ に置く。顔写真は非推奨）
    icon: z.string().optional().default(""),
  }),
});

export const collections = { blog, about };
