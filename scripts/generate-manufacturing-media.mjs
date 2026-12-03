import { readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
const base = fileURLToPath(new URL("../public/manufacturing-atelier/", import.meta.url));
const keys = ["development", "materials", "production", "quality"];
const manifest = {};
for (const key of keys) {
  let files;
  try { files = await readdir(path.join(base,key), { withFileTypes:true }); }
  catch (error) { if (error.code === "ENOENT") { manifest[key] = []; continue; } throw error; }
  manifest[key] = files.filter(file => file.isFile() && /\.(png|jpe?g|webp|avif)$/i.test(file.name))
    .sort((a,b) => a.name.localeCompare(b.name,"en",{numeric:true}))
    .map(file => ({src:`/manufacturing-atelier/${key}/${encodeURIComponent(file.name)}`}));
}
await writeFile(path.join(base,"media.json"),JSON.stringify(manifest,null,2)+"\n");
console.log("Updated public/manufacturing-atelier/media.json");
