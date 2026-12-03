# archistico.github.io

Sito personale di **Emilie Rollandin**, architetto e sviluppatrice software.
Statico: HTML + CSS + JavaScript, nessun framework, nessuna dipendenza, nessun cookie.

## File

| File | Contenuto |
|---|---|
| `index.html` | Pagina unica: profilo, percorso, progetti, studio & editoria, contatti |
| `style.css` | Stile "tavola di progetto": carta, inchiostro, quote, cartiglio |
| `script.js` | Archivio progetti (array `PROJECTS`) con filtri per area e ricerca; menu mobile; navigazione attiva |
| `favicon.svg` | Monogramma ER |
| `404.html` | Pagina di errore servita da GitHub Pages |
| `img/` | Anteprime JPG dei progetti (800×500) e immagine di condivisione `og-image.jpg` (1200×630) |

## Aggiornare i contenuti

- **Nuovo progetto nell'archivio**: aggiungi un oggetto a `PROJECTS` in `script.js`
  (`repo`, `name` facoltativo, `area`, `stack`, `desc`, `demo` facoltativo).
- **Progetti in evidenza / demo**: sono scritti direttamente in `index.html`, sezione `#progetti`.
- **Esperienze**: sezione `#percorso` di `index.html`.

## Fonti dei dati

- Biografia e percorso: [archistico.com/studio](https://www.archistico.com/studio/) e CV precedente di questo repository
- Progetti: repository pubblici di [github.com/archistico](https://github.com/archistico)
- Editoria: [elmisworld.com](https://www.elmisworld.com/), [archistico.com/helpbook](https://www.archistico.com/helpbook/)

## Pubblicazione

GitHub Pages pubblica la radice della branch `main`: basta sostituire i file e fare push.
Prova in locale con `python -m http.server` e apri `http://localhost:8000`.
