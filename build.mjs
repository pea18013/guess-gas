import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const parts = [
  ["/*__CSS__*/", "guess-gas-style.css"],
  ["/*__DATA__*/", "guess-gas-data.js"],
  ["/*__I18N__*/", "guess-gas-i18n.js"],
  ["/*__APP__*/", "guess-gas-app.js"]
];

let html = read("guess-gas-template.html");
for (const [token, file] of parts) {
  if (!html.includes(token)) throw new Error(`Missing placeholder ${token}`);
  html = html.replace(token, () => read(file));
}

for (const file of ["index.html", "guess-gas.html"]) {
  fs.writeFileSync(path.join(root, file), html);
}
console.log(`Built index.html and guess-gas.html (${Buffer.byteLength(html)} bytes)`);
