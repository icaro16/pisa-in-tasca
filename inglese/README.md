# Inglese in tasca

App per imparare a parlare inglese, per chi parla italiano. Sito statico, senza server e senza account: con GitHub Pages si apre in `/inglese/`.

- Test iniziale (A1-C1), 20 lezioni, 14 suoni difficili per gli italiani, ripasso a distanze crescenti.
- Voci preregistrate; dopo «Scarica tutte le voci» funziona anche senza internet.
- «Tocca e parla» usa il riconoscimento vocale del browser: serve HTTPS, di solito internet, e non c'è su tutti i browser. Dove manca, ci si registra e ci si confronta con il modello.

## Modificare i contenuti

I testi sono in `dati.js`. Dopo una modifica:

1. testi inglesi cambiati: `python3 strumenti/voci.py CARTELLA_MODELLO` (istruzioni nel file), poi riascoltare le voci nuove;
2. sempre: `node strumenti/versione.mjs`, altrimenti i telefoni tengono la versione vecchia.

Prova in locale: `python3 -m http.server` dalla cartella principale del repository, poi `http://localhost:8000/inglese/`.

Voci sintetiche: Kokoro 82M (Apache 2.0). Carattere Figtree (SIL OFL 1.1), nella cartella principale.
