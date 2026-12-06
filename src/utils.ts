import { getCollection } from "astro:content";

// 公開してよい記事を新しい順で返す（本番では draft: true を除外）
export async function getPosts() {
  const posts = await getCollection("blog", (p) => !import.meta.env.PROD || !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
