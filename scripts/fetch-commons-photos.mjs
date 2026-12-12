// Cove-specific images straight from Wikimedia Commons search (the Wikipedia
// REST summary falls back to the parent town, which gave four Jávea coves the
// same generic photo). Picks the first real photo match per query.
import { writeFile } from "node:fs/promises";

const UA =
  "ValenciaBoysTripApp/1.0 (personal trip companion; contact ryangdata)";

// spot id -> Commons search queries, best first
const QUERIES = {
  granadella: ["Cala Granadella", "Granadella Xàbia", "Playa Granadella Javea"],
  portitxol: ["Portitxol Xàbia", "Cala Barraca Javea", "Illa del Portitxol"],
  arenal: ["Platja de l'Arenal Xàbia", "Arenal Javea beach"],
  moraig: ["Cala del Moraig", "Moraig Benitatxell", "Cova dels Arcs"],
  sardinera: ["Cala Sardinera", "Cap Prim Xàbia"],
  lesrotes: ["Les Rotes Dénia", "Playa Les Rotes"],
  covatallada: ["Cova Tallada", "Cova Tallada Dénia"],
  lasmarinas: ["Playa Las Marinas Dénia", "Les Marines Dénia"],
  denia: ["Castell de Dénia", "Dénia castle", "Dénia port"],
  moraira: ["Moraira beach", "Moraira castle", "Cala Portet Moraira"],
  baladrar: ["Cala Baladrar", "Baladrar Benissa"],
  capnau: ["Cap de la Nau", "Cabo de la Nao"],
  montgo: ["Montgó Dénia", "Montgó massif"],

  malvarrosa: ["Playa de la Malvarrosa", "Malvarrosa Valencia beach"],
  patacona: ["Playa de la Patacona", "Patacona Alboraya"],
  cabanyal: ["Playa del Cabanyal", "Cabanyal Valencia beach"],
  arenasvlc: ["Playa de las Arenas Valencia", "Playa Las Arenas Valencia"],
  elsaler: ["Playa El Saler", "El Saler beach"],
  devesa: ["Devesa El Saler", "Dehesa del Saler"],
  perellonet: ["El Perellonet", "Playa El Perellonet"],
  cullera: ["Playa de Cullera", "Cullera beach", "Castillo de Cullera"],
  portsaplaya: ["Port Saplaya", "Port Saplaya Alboraya"],
  albufera: ["Albufera Valencia sunset", "Albufera lagoon", "Albufera barca"],
  elpalmar: ["El Palmar Valencia", "Paella valenciana", "Albufera El Palmar"],
};

const BAD = /(map|mapa|logo|coat of arms|escudo|flag|bandera|location|locator|svg|diagram|plan de|situación)/i;

async function commonsSearch(q) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrnamespace=6&gsrlimit=12&gsrsearch=" +
    encodeURIComponent(q) +
    "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=800";
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) return [];
  const j = await res.json();
  const pages = j?.query?.pages;
  if (!pages) return [];
  return Object.values(pages);
}

const out = {};
let hit = 0,
  miss = 0;

for (const [id, queries] of Object.entries(QUERIES)) {
  let found = null;
  for (const q of queries) {
    const pages = await commonsSearch(q);
    await new Promise((r) => setTimeout(r, 900));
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
    out[id] = found;
    hit++;
    console.log(`✓ ${id}  ${found.title}  [${found.licence ?? "?"}]  via "${found.via}"`);
  } else {
    out[id] = null;
    miss++;
    console.log(`✗ ${id}  NO IMAGE`);
  }
}

await writeFile(
  new URL("./beach-photos.json", import.meta.url),
  JSON.stringify(out, null, 2) + "\n"
);
console.log(`\n${hit} with photos, ${miss} without.`);
