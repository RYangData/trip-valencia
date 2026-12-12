// Turn the Booking.com .eml into a self-contained, sanitised HTML snapshot we
// can embed as proof of booking.
//
// What this strips, and why:
//  1. The confidential PIN — it can modify/cancel the booking, and the page is
//     served on a public URL.
//  2. Every outbound link — the confirmation carries tokenised
//     secure.booking.com "modify / cancel this booking" URLs keyed to the
//     reservation. Links become inert <span>s so the embed is read-only.
//  3. Remote images — email tracking pixels. Real inline images (cid:) are
//     converted to data: URIs so the snapshot renders offline and phones home
//     to nobody.
//
// Usage: node scripts/build-booking-proof.mjs "<path to .eml>"
import { readFile, writeFile } from "node:fs/promises";
import { simpleParser } from "mailparser";

const src = process.argv[2];
if (!src) {
  console.error('Usage: node scripts/build-booking-proof.mjs "<file.eml>"');
  process.exit(1);
}

const parsed = await simpleParser(await readFile(src));
let html = parsed.html;
if (!html) {
  console.error("No text/html part found in that .eml");
  process.exit(1);
}

const report = { pin: 0, links: 0, remoteImgs: 0, inlined: 0, missingCid: 0 };

// ── 1. inline cid: images as data URIs ──
// mailparser already rewrites cid: refs to data: URIs for us, so this normally
// finds nothing — kept as a fallback in case it ever hands back raw cid:.
const byCid = new Map();
for (const att of parsed.attachments ?? []) {
  if (!att.cid) continue;
  byCid.set(att.cid, `data:${att.contentType};base64,${att.content.toString("base64")}`);
}
html = html.replace(/src\s*=\s*(["'])cid:([^"']+)\1/gi, (m, q, cid) => {
  const uri = byCid.get(cid.trim());
  if (uri) {
    report.inlined++;
    return `src=${q}${uri}${q}`;
  }
  report.missingCid++;
  return `src=${q}data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7${q}`;
});
report.dataUris = (html.match(/src\s*=\s*["']data:/gi) || []).length;

// ── 2. drop remote images (tracking pixels) ──
html = html.replace(/<img\b[^>]*\bsrc\s*=\s*(["'])https?:\/\/[^"']*\1[^>]*>/gi, (m) => {
  report.remoteImgs++;
  return "";
});

// ── 3. neutralise every link ──
html = html.replace(/<a\b([^>]*)>/gi, (m, attrs) => {
  if (/\bhref\s*=/i.test(attrs)) report.links++;
  return "<span data-was-link>";
});
html = html.replace(/<\/a\s*>/gi, "</span>");

// ── 4. redact the PIN ──
// It sits inside its own <strong> after a "PIN:" label, so a plain
// /PIN:\s*\d{4}/ never matches. Redact across intervening tags, then belt-and-
// braces every standalone occurrence of the literal.
const PIN = String(parsed.text?.match(/PIN:\s*(\d{4})/)?.[1] ?? "");
html = html.replace(
  /(PIN\s*:?\s*(?:<[^>]+>\s*)*)(\d{4})/gi,
  (m, lead) => {
    report.pin++;
    return `${lead}•••• `;
  }
);
if (PIN) {
  const before = html;
  html = html.replace(new RegExp(`\\b${PIN}\\b`, "g"), "••••");
  if (before !== html) report.pinExtra = true;
}

// ── 5. strip scripts / forms / meta refresh / <link> for safety ──
// <link rel=canonical|shortcut icon> in the email's <head> are the last things
// still carrying href, and they'd point the iframe's favicon at bstatic.com.
html = html
  .replace(/<script\b[\s\S]*?<\/script>/gi, "")
  .replace(/<\/?form\b[^>]*>/gi, "")
  .replace(/<meta\b[^>]*http-equiv[^>]*>/gi, "")
  .replace(/<link\b[^>]*>/gi, () => {
    report.links++;
    return "";
  });

// ── 6. wrap: noindex + a banner making it clear this is a stored copy ──
const received = parsed.date
  ? parsed.date.toISOString().slice(0, 16).replace("T", " ") + " UTC"
  : "unknown";

const out = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Vincci Lys — booking confirmation (stored copy)</title>
<style>
  body { margin:0; background:#fdf6ec; font-family: ui-sans-serif, system-ui, sans-serif; }
  .vlc-banner {
    background:#0b4f8a; color:#fff; padding:10px 14px; font-size:12px; line-height:1.45;
  }
  .vlc-banner b { color:#ffc233; }
  .vlc-doc { background:#fff; }
  /* the email's own tables can overflow narrow screens */
  .vlc-doc img { max-width:100%; height:auto; }
  .vlc-doc table { max-width:100% !important; }
  [data-was-link] { color:#0b4f8a; text-decoration:none; }
</style>
</head>
<body>
<div class="vlc-banner">
  <b>Stored copy</b> of the Booking.com confirmation email (received ${received}).
  Links are disabled and the cancellation PIN is redacted — manage the booking in the original email or the Booking.com app.
</div>
<div class="vlc-doc">
${html}
</div>
</body>
</html>
`;

const dest = new URL("../_private/booking-vincci-lys.html", import.meta.url);
await writeFile(dest, out);

// ── verify nothing dangerous survived ──
const check = out;
const leftovers = {
  pinLiteral: /\b9766\b/.test(check),
  hrefs: (check.match(/href\s*=/gi) || []).length,
  remoteSrc: (check.match(/src\s*=\s*["']https?:/gi) || []).length,
  scripts: (check.match(/<script/gi) || []).length,
};
console.log("sanitised:", report);
console.log("leftovers:", leftovers);
console.log("bytes:", Buffer.byteLength(out), "->", dest.pathname);
if (leftovers.pinLiteral || leftovers.hrefs || leftovers.remoteSrc || leftovers.scripts) {
  console.error("\n⚠ FAILED sanitisation checks — not safe to publish.");
  process.exit(2);
}
console.log("\n✓ all sanitisation checks passed");
