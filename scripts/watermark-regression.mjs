import { readFileSync } from "node:fs";
import { defaultEntitlement, limitsFor } from "../src/lib/quota.ts";
import { pricingMarkup } from "../shared/pricing-markup.ts";

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exitCode = 1;
  } else {
    console.log(`ok  ${message}`);
  }
}

for (const plan of ["guest_free", "free", "pro"]) {
  assert(limitsFor(plan).watermark === false, `${plan} limits are watermark-free`);
  assert(defaultEntitlement({ plan_id: plan }).watermark === false, `${plan} entitlement is watermark-free`);
}

const exportSource = readFileSync("src/lib/export.ts", "utf8");
const previewSource = readFileSync("src/components/PaperPreview.tsx", "utf8");
assert(!exportSource.includes("paintWatermark"), "export renderer contains no watermark painter");
assert(!previewSource.includes("sheet-watermark"), "preview contains no watermark layer");

const pricing = pricingMarkup(true, true, false, false, "guest_free", "waffo");
assert(pricing.includes("Watermark-free downloads"), "Free card promises watermark-free downloads");
assert(pricing.includes("<tr><td>Watermark</td><td>None</td><td>None</td></tr>"), "comparison table shows no watermark on either plan");
assert(!pricing.includes("Removed after sign-in"), "pricing omits the old sign-in watermark rule");

if (process.exitCode) process.exit(1);
console.log("watermark regression passed");
