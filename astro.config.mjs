// @ts-check
import { defineConfig } from "astro/config";
import { SITE } from "./src/site.config.ts";

// 公開URL（SITE.url）が決まったら src/site.config.ts に書く。ここは触らない
export default defineConfig({
  site: SITE.url || undefined,
  markdown: {
    shikiConfig: { theme: "github-light", wrap: true },
  },
});
