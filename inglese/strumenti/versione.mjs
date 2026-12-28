// Da lanciare prima di pubblicare: aggiorna la versione in sw.js, così i telefoni scaricano i file nuovi.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const at = f => new URL('../' + f, import.meta.url), h = createHash('sha256');
const sw = readFileSync(at('sw.js'), 'utf8').replace(/inglese-[0-9a-f]{6}'/, "inglese-000000'");
for (const f of ['index.html', 'prova.html', 'app.js', 'dati.js', 'confronto.js', 'orecchio.js', 'manifest.webmanifest']) h.update(readFileSync(at(f)));
const v = h.update(sw).digest('hex').slice(0, 6);
writeFileSync(at('sw.js'), sw.replace("inglese-000000'", `inglese-${v}'`));
console.log('versione', v);
