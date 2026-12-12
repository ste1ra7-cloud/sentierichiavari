# Prompt di riferimento (da incollare in una nuova chat)

Lavoro sul sito statico "Sentieri Chiavari - Èrbi e prie e antighe vie de Ciävai" (www.sentierichiavari.it). Il sito è pubblicato su GitHub Pages. La cartella locale è `E:\Lavoro in Sospeso\SentieriChiavari - Rev 2026\sentierichiavari`, che è anche il repository git.

Il sito è in HTML/CSS/JS puro, senza framework né dipendenze:
- 8 pagine (index, percorsi, curiosita, galleria, video, obiettivo, contatti, privacy) più 404.html;
- un unico css/style.css e un unico js/main.js;
- font Montserrat ospitati sul sito;
- icone SVG in sprite inline in ogni pagina.

Vincoli da rispettare:
- La CSP in `<meta>` ammette solo `'self'`: niente stili o script inline, niente handler `on…`, niente immagini `data:`.
- Ogni pagina ha canonical assoluto e Open Graph; la home ha canonical `https://www.sentierichiavari.it/`.
- Le immagini hanno sempre `alt`, `width` e `height`.
- YouTube e Google Maps si caricano solo al clic (pulsante `.embed button[data-src]`), per la privacy.
- 404.html usa percorsi assoluti (`/css/style.css` ecc.) e `noindex`.
- Quando aggiungi o rimuovi una pagina, aggiorna sitemap.xml (con `lastmod`) e il menu di tutte le pagine.
- Non modificare img/carta_sentieri_chiavari.pdf (non è più linkata, ma resta nella cartella).

Leggi prima `_progetto/MAPPA-LAVORO.md` per stato e registro interventi, e aggiornalo alla fine di ogni modifica.
