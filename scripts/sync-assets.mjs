// Recorre /public y genera data/assets.generated.json.
//  - Logos:  public/logos/{participants|historical-partners|confirmed-sponsors}/*.png|svg|webp|jpg
//  - Fotos:  public/images/events/{first-edition|second-edition}/*.jpg|png|webp
// Nombres de logos: public/logos/names.json  { "archivo-sin-extension": "Nombre visible" }
// Textos alt de fotos: public/images/events/captions.json { "first-edition/archivo.jpg": "Descripción" }
// Archivos que empiecen con "_" o "." se ignoran (útil para dejar logos pendientes).
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, extname, basename } from "node:path";

const root = process.cwd();
const pub = join(root, "public");
const IMG = new Set([".png", ".svg", ".webp", ".jpg", ".jpeg", ".avif"]);
const list = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => !f.startsWith("_") && !f.startsWith(".") && IMG.has(extname(f).toLowerCase()) && statSync(join(dir, f)).isFile()).sort((a, b) => a.localeCompare(b, "es", { numeric: true })) : []);
const readJson = (p) => { try { return JSON.parse(readFileSync(p, "utf8")); } catch { return {}; } };
const pretty = (s) => s.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const names = readJson(join(pub, "logos/names.json"));
const groups = { participants: "participantes", "historical-partners": "historicos", "confirmed-sponsors": "confirmados2027" };
const logos = [];
for (const [folder, group] of Object.entries(groups)) {
  for (const f of list(join(pub, "logos", folder))) {
    const slug = basename(f, extname(f));
    logos.push({ name: names[slug] ?? pretty(slug), src: `/logos/${folder}/${f}`, group });
  }
}

const caps = readJson(join(pub, "images/events/captions.json"));
const editions = {};
for (const [key, folder] of [["I", "first-edition"], ["II", "second-edition"]]) {
  editions[key] = list(join(pub, "images/events", folder)).map((f) => {
    const slug = basename(f, extname(f)).replace(/^\d+-/, "");
    return { src: `/images/events/${folder}/${f}`, alt: caps[`${folder}/${f}`] ?? pretty(slug), tags: slug.split("-") };
  });
}

writeFileSync(join(root, "data/assets.generated.json"), JSON.stringify({ logos, editions }, null, 2) + "\n");
console.log(`sync-assets: ${logos.length} logos · ${editions.I.length} fotos ed. I · ${editions.II.length} fotos ed. II`);
