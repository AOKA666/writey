import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { HANDWRITING_STYLES } from "../src/content/handwriting.ts";

const root = process.cwd();
const newProFaces = new Map([
  ["Reenie Beanie", "reenie-beanie-latin-400-normal.woff2"],
  ["Nothing You Could Do", "nothing-you-could-do-latin-400-normal.woff2"],
  ["Cedarville Cursive", "cedarville-cursive-latin-400-normal.woff2"],
  ["Zeyada", "zeyada-latin-400-normal.woff2"],
  ["La Belle Aurore", "la-belle-aurore-latin-400-normal.woff2"],
  ["Sacramento", "sacramento-latin-400-normal.woff2"],
  ["Allura", "allura-latin-400-normal.woff2"],
  ["Rock Salt", "rock-salt-latin-400-normal.woff2"],
]);

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exitCode = 1;
  } else {
    console.log(`ok  ${message}`);
  }
}

const free = HANDWRITING_STYLES.filter((style) => style.plan === "free");
const pro = HANDWRITING_STYLES.filter((style) => style.plan === "pro");
const css = readFileSync(join(root, "public", "fonts", "fonts.css"), "utf8");

assert(HANDWRITING_STYLES.length === 23, "catalog contains 23 handwriting styles");
assert(free.length === 11, "existing 11 Free styles are preserved");
assert(pro.length === 12, "Pro contains 12 styles");

for (const [fontFamily, fileName] of newProFaces) {
  const style = pro.find((item) => item.fontFamily.startsWith(fontFamily));
  assert(Boolean(style), `${fontFamily} is mapped to a Pro style`);
  assert(existsSync(join(root, "public", "fonts", fileName)), `${fileName} exists`);
  assert(css.includes(`/fonts/${fileName}`), `${fileName} is registered in fonts.css`);
}

assert(
  HANDWRITING_STYLES.every((style) => !/Sacramento|Dancing Script/.test(style.name)),
  "Reserved Font Names are not exposed as product style names",
);

if (process.exitCode) {
  console.error("font catalog regression failed");
  process.exit(1);
}
console.log("font catalog regression passed");
