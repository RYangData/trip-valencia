// Retry only the ids that came back empty, merging into the existing JSON.
// Slower cadence (2s) — the first pass looked rate-limited partway through.
import { readFile, writeFile } from "node:fs/promises";

const UA =
  "ValenciaBoysTripApp/1.0 (personal trip companion; contact ryangdata)";
const path = new URL("./beach-photos.json", import.meta.url);
const existing = JSON.parse(await readFile(path, "utf8"));

const QUERIES = {
  baladrar: ["Cala Baladrar", "Benissa costa", "Benissa"],
  capnau: ["Cap de la Nau", "Cabo de la Nao Javea", "Xàbia far"],
  montgo: ["Montgó", "Montgo Denia mountain"],
  malvarrosa: ["Playa de la Malvarrosa", "Malvarrosa", "Platja de la Malva-rosa"],
  patacona: ["Playa de la Patacona", "Patacona", "Alboraya platja"],
  cabanyal: ["Cabanyal", "Playa del Cabanyal", "Cabanyal Valencia"],
  arenasvlc: ["Playa de las Arenas Valencia", "Platja de les Arenes"],
  elsaler: ["El Saler", "Playa del Saler", "Saler platja"],
  devesa: ["Devesa del Saler", "Dehesa del Saler", "Albufera dunes"],
  perellonet: ["Perellonet", "El Perelló Valencia"],
  cullera: ["Cullera", "Castillo de Cullera", "Cullera platja"],
  portsaplaya: ["Port Saplaya", "Portsaplaya"],
  albufera: ["Albufera", "Albufera de Valencia", "Albufera barques"],
  elpalmar: ["El Palmar Valencia", "Albufera El Palmar", "Paella valenciana"],
};

const BAD =
  /(map|mapa|logo|coat of arms|escudo|flag|bandera|location|locator|svg|diagram|plan de|situación|\.svg)/i;

async function commonsSearch(q) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrnamespace=6&gsrlimit=15&gsrsearch=" +
    encodeURIComponent(q) +
    "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=800";
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) {
    console.log(`   (HTTP ${res.status} on "${q}")`);
    return [];
  }
  const j = await res.json();
  return Object.values(j?.query?.pages ?? {});
}

let hit = 0;
for (const [id, queries] of Object.entries(QUERIES)) {
  if (existing[id]?.photo) continue;
  let found = null;
  for (const q of queries) {
    const pages = await commonsSearch(q);
    await new Promise((r) => setTimeout(r, 2000));
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info) continue;
      if (!/^image\/(jpeg|png|webp)$/.test(info.mime ?? "")) continue;
      if (BAD.test(p.title)) continue;
      if ((info.width ?? 0) < 600) continue;
      const meta = info.extmetadata ?? {};
      const artist = (meta.Artist?.value ?? "")
        .replace(/<[^>]*>/g, "")
        .trim()
        .slice(0, 80);
      found = {
        photo: info.thumburl ?? info.url,
        credit: artist || "Wikimedia Commons",
        licence: (meta.LicenseShortName?.value ?? "").trim() || null,
        source: info.descriptionurl ?? null,
        via: q,
        title: p.title,
      };
      break;
    }
    if (found) break;
  }
  if (found) {
    existing[id] = found;
    hit++;
    console.log(`✓ ${id}  ${found.title}  [${found.licence ?? "?"}]`);
  } else {
    console.log(`✗ ${id}  still nothing`);
  }
}

await writeFile(path, JSON.stringify(existing, null, 2) + "\n");
const total = Object.values(existing).filter((v) => v?.photo).length;
console.log(`\n+${hit} this pass; ${total}/${Object.keys(existing).length} total with photos.`);
