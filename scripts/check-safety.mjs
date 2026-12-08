// 公開前の安全チェック（npm run check で実行）
// 個人情報・危険なコードが紛れ込んでいないかを機械的に探す。
// 「見つからない＝安全」ではない。最後は自分の目で確認すること。
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, extname, relative } from "node:path";

const ROOT = process.cwd();
const TARGETS = ["src", "public"];
const TEXT_EXT = new Set([".md", ".mdx", ".astro", ".ts", ".js", ".mjs", ".css", ".html", ".txt", ".json", ".svg"]);
const JPEG_EXT = new Set([".jpg", ".jpeg"]);

// [種類, 正規表現, 説明, 重大度]  error=公開NG / warn=要確認
const RULES = [
  ["メールアドレス", /[\w.+-]+@[\w-]+\.[\w.-]+/g, "メールアドレスは載せない（迷惑メールの原因）", "error"],
  ["電話番号", /0\d{1,4}-\d{1,4}-\d{3,4}|0[789]0\d{8}/g, "電話番号は載せない", "error"],
  ["郵便番号", /〒\s?\d{3}-?\d{4}/g, "住所につながる情報は載せない", "error"],
  ["フォーム", /<form[\s>]/gi, "入力フォームは置かない（個人情報を集めてしまう）", "error"],
  ["入力欄", /<input[\s>]|<textarea[\s>]/gi, "入力欄は置かない", "error"],
  ["外部スクリプト", /<script[^>]+src=["']?https?:/gi, "外部のスクリプトは読み込まない", "error"],
  ["埋め込み", /<iframe[\s>]/gi, "埋め込み（iframe）は使わない", "warn"],
  ["外部の画像", /<img[^>]+src=["']?https?:|!\[[^\]]*\]\(https?:/gi, "他のサイトの画像は直接表示しない。自分の画像を public/images/ に置く（権利も確認）", "warn"],
  ["秘密の鍵っぽい文字列", /(api[_-]?key|secret|token|password)\s*[:=]\s*["'][^"']{8,}/gi, "鍵・パスワードは絶対に書かない", "error"],
  ["住所っぽい表記", /(都|道|府|県)[^\s、。]{1,6}(市|区|町|村)[^\s、。]{0,8}\d+[-ー丁目]/g, "住所は載せない", "warn"],
];

// このファイル自体や例示用の文字列は除外
const ALLOW = [/example\.(com|org|net)/, /noreply@/];

const findings = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) walk(path);
    else check(path);
  }
}

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif"]);
const MB = 1024 * 1024;

function check(path) {
  const ext = extname(path).toLowerCase();
  const rel = relative(ROOT, path);
  if (IMAGE_EXT.has(ext)) {
    // 画像が大きすぎるとサイトが重くなる。25MB超は公開先によってアップロードできない
    const size = statSync(path).size;
    if (size > 25 * MB) {
      findings.push({ level: "error", rel, line: "-", kind: "大きすぎる画像", hint: "25MBを超えると公開できないことがある。小さくする（docs/writing.md「画像を小さくする」）", text: `${(size / MB).toFixed(1)}MB` });
    } else if (size > 1 * MB) {
      findings.push({ level: "warn", rel, line: "-", kind: "大きい画像", hint: "サイトが重くなる。横1600px・1MB以下が目安（docs/writing.md「画像を小さくする」）", text: `${(size / MB).toFixed(1)}MB` });
    }
  }
  if (JPEG_EXT.has(ext)) {
    // JPEG の Exif には撮影場所（GPS）が入っていることがある
    const head = readFileSync(path).subarray(0, 64 * 1024).toString("latin1");
    if (head.includes("Exif")) {
      findings.push({ level: "warn", rel, line: "-", kind: "画像のExif情報", hint: "撮影場所が入っている可能性。PNGに変換するかExifを消す（docs/writing.md）", text: "" });
    }
    return;
  }
  if (!TEXT_EXT.has(ext)) return;
  const lines = readFileSync(path, "utf8").split("\n");
  lines.forEach((text, i) => {
    for (const [kind, re, hint, level] of RULES) {
      for (const m of text.matchAll(re)) {
        if (ALLOW.some((a) => a.test(m[0]))) continue;
        findings.push({ level, rel, line: i + 1, kind, hint, text: m[0] });
      }
    }
  });
}

for (const t of TARGETS) if (existsSync(join(ROOT, t))) walk(join(ROOT, t));
if (existsSync(join(ROOT, ".env"))) {
  findings.push({ level: "warn", rel: ".env", line: "-", kind: "秘密情報ファイル", hint: "このサイトでは .env は不要。中身を確認して消す", text: "" });
}

const errors = findings.filter((f) => f.level === "error");
const warns = findings.filter((f) => f.level === "warn");
for (const f of [...errors, ...warns]) {
  const mark = f.level === "error" ? "✖ NG  " : "△ 確認";
  console.log(`${mark} ${f.rel}:${f.line}  [${f.kind}] ${f.text}\n        → ${f.hint}`);
}
console.log(`\n安全チェック：NG ${errors.length}件 / 要確認 ${warns.length}件`);
if (errors.length > 0) {
  console.log("NG を直してから公開してください。わからなければAIに「安全チェックの結果を直して」と頼む。");
  process.exit(1);
}
console.log("機械チェックは通過。最後に自分の目でも確認してください（docs/publish.md）。");
