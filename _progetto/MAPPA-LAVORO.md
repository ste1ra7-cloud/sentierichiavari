# Sentieri Chiavari — mappa del lavoro

Sito statico: www.sentierichiavari.it, servito da GitHub Pages (file CNAME). Il dominio è su Aruba e i DNS puntano a GitHub.
La cartella `_progetto/` non viene pubblicata, perché Jekyll ignora le cartelle che iniziano con `_`.

## Struttura
| File | Contenuto |
|---|---|
| index.html | Home: hero con logo, 3 riquadri, testo introduttivo, cartine, carta ufficiale Google My Maps (`#carta`, caricata al clic), donazione PayPal |
| percorsi.html | Avvertenze (`#avvertenze`), 12 itinerari con segnavia, scheda tempi e dislivelli, download di cartine e KML, ciclabili |
| curiosita.html | Fioriture, mulini, scaffa, edicole votive, sorgenti |
| galleria.html | Galleria foto con lightbox (`<dialog>`) |
| video.html | Video YouTube nocookie caricati al clic |
| obiettivo.html, contatti.html, privacy.html | Pagine di testo |
| 404.html | Pagina di errore: percorsi assoluti `/…` e `noindex` |
| css/style.css | Unico foglio di stile (font Montserrat locali) |
| js/main.js | Menu mobile, anno nel copyright, torna su, embed al clic, lightbox |
| sitemap.xml, robots.txt | SEO (la sitemap non include la 404) |
| img/, kml/, fonts/ | Risorse. La carta PDF (img/carta_sentieri_chiavari.pdf, 14,6 MB) non è più linkata ma resta nella cartella: NON va toccata |

## Regole del codice
- CSP via `<meta>`: solo `'self'`. Quindi niente `style=""`, niente `<style>`, niente script inline e niente handler `on…`. Le immagini possono venire solo dal sito, non da `data:`.
- Ogni pagina ha: canonical assoluto, Open Graph (l'immagine è l'header della pagina, 1920 px) e `twitter:card`.
- Le immagini hanno sempre `alt`, `width` e `height`. Quelle sotto la piega usano `loading="lazy"`.
- I link esterni con `target="_blank"` hanno `rel="noopener"`.

## Registro interventi
- **2026-12-10**: revisione del codice e validazione W3C.
  - Creati sitemap.xml e robots.txt.
  - Aggiunti canonical e Open Graph su 9 pagine.
  - Nuova meta description per percorsi.html (prima era uguale a quella della home).
  - Link al CAI portato a https.
  - curiosita.html: rimossi `</img>` e `</p>` di troppo.
  - galleria.html: l'`<img>` del lightbox ora la crea main.js (prima non aveva `src`, markup non valido).
  - Creata 404.html e aggiunta la classe `.actions` in style.css.
- **2026-12-10 (larghezze)**:
  - privacy, obiettivo e 404 passano da `<div class="wrap prose">` a `<div class="wrap">`. Prima `.prose` restringeva l'intero contenitore a 68ch, centrato; ora è largo come nelle altre pagine e i paragrafi restano a 68ch tramite `.wrap>p`.
  - Aggiunto `footer .wrap>p{max-width:none}` per allargare la nota privacy del footer.
  - Regola: non usare `.prose` sullo stesso elemento di `.wrap`.
- **2026-12-10 (galleria e percorsi)**:
  - galleria.html: alt delle foto compilati dall'utente; riunito un tag `<a>` spezzato prima di vie-ardesia-07; corretti refusi e grafie negli alt.
  - style.css: il separatore tra le sezioni di percorsi.html passa da `.itin+.itin` a `.itin~.section`, così compare anche prima di Sentiero Liguria, Lungo Entella e Ciclovia dell'Ardesia (sezioni senza `.itin`).
- **2026-12-10 (home)**: in index.html aggiunto il blocco "Carta escursionistica ufficiale delle Creuze di Chiavari" (Comune di Chiavari). È un embed Google My Maps caricato al clic (`.embed.map`), messo tra le cartine e la donazione; aggiunto il simbolo `i-map` allo sprite. È la stessa mappa (stesso `mid`) di anteprima.html. Privacy invariata: la sezione "Contenuti di terze parti" copre già la mappa.
- **2026-12-10 (privacy)**: la sezione "Dati di navigazione" diventa "Hosting e dati di navigazione": GitHub Pages (USA), log degli IP per sicurezza, trasferimenti negli USA con EU-U.S. Data Privacy Framework e SCC. Aggiornata la data a dicembre 2026. Non servono banner cookie: niente analytics, font locali, embed Google caricati al clic, social solo come link, nessun modulo di contatto (solo mailto).
- **2026-12-12 (avvertenze)**:
  - percorsi.html: riquadro `aside.warn#avvertenze` "Prima di partire" (informazioni indicative, escursione sotto la propria responsabilità, nessuna garanzia di percorribilità, 112), messo prima dell'indice.
  - Footer di tutte le pagine: link "Avvertenze sui percorsi" accanto all'informativa privacy (nella 404 con percorso `/percorsi.html#avvertenze`).
  - style.css: classe `.warn`. Corretto anche uno scorrimento orizzontale su mobile già presente in percorsi.html: `.split` ora usa `minmax(0,1fr)`, altrimenti la cartina da 434 px allargava la griglia.
  - Banner cookie e termini e condizioni non necessari: il sito non installa cookie ed è non commerciale.
- **2026-12-12 (PDF)**: tolto da percorsi.html il link di download "Carta dei sentieri di Chiavari (PDF)". Il file img/carta_sentieri_chiavari.pdf resta nella cartella e non è più linkato da nessuna pagina.
- **2026-12-12 (anteprima e avvertenze)**:
  - Eliminata anteprima.html, che conteneva la stessa mappa della home. Il pulsante in percorsi.html ora porta a `index.html#carta` con il testo "Carta escursionistica ufficiale su mappa". Pagina tolta dalla sitemap; tutti i `lastmod` portati a 2026-12-12.
  - `.warn` ora è largo quanto il wrap; da 56rem in su l'elenco va su due colonne.
- **2026-12-12 (schede facts)**:
  - percorsi.html: Sentiero Liguria (#13) e Lungo Entella (#ciclabile) diventano `.itin` con il riquadro `dl.facts`. Sentiero Liguria: segnavia sentiero_liguria.svg, 6 ore, 17 km - 550 m, Turistico-Escursionistico. Ciclabile: 30 minuti in bici, 4 km fino a Carasco, dislivello trascurabile, Turistico, senza segnavia.
  - style.css: la prima colonna di `.facts` su mobile passa da `minmax(6.5rem,auto)` a `minmax(6.5rem,40%)`, perché le etichette lunghe schiacciavano i valori.
- **2026-12-12 (foto ciclabile)**: in percorsi.html la foto grande lungo-entella.jpg è sostituita da una `.strip` con tre ritagli 370×400 (img/foto/ciclabile/entella01–03.jpg) ricavati da galleria/044, 041 e 042. lungo-entella.jpg non è più usata.
- **2026-12-12 (Ciclovia dell'Ardesia)**: #ciclovia-ardesia diventa `.itin` con `dl.facts` (segnavia ciclovia.svg "lettera A bianca su fondo blu", tempo variabile, 35 km circa fino a Gattorna, Turistico per MTB e Gravel) e con una `.strip` di img/foto/fontanabuona/fontanabuona01–03.jpg. Ora tutte le sezioni di percorsi.html hanno la scheda dati.
- **2026-12-12 (paragrafi larghi)**: su richiesta dell'utente curiosita.html, video.html e obiettivo.html hanno `<main class="wide">`, che toglie il limite di 68ch a paragrafi, h2, h3 ed elenchi (regola `.wide …{max-width:none}`). Le altre pagine restano a 68ch; per estenderlo basta aggiungere `class="wide"` al loro `<main>`.
- **Falsi positivi noti del validatore html5validator** (versione datata): `fetchpriority` sulle img e le proprietà CSS moderne (`inset`, `aspect-ratio`, `var()`…).

## Da fare / idee
- Inviare la sitemap a Google Search Console dopo il push.
