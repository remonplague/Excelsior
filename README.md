# Excelsior

Skin e script del forum **Excelsior** (excelsiorgdr.forumfree.it), un GDR play by forum Marvel
ambientato all'alba dell'Era degli Eroi: New York, gli Stati Uniti, il mondo, lo spazio, il passato,
il futuro e le realtà alternative. Si giocano i personaggi canon scelti dai giocatori, con il sistema
**Marvel Multiverse Role-Playing Game**.

Il motore (barra in alto, pannelli, Portfolio con più personaggi per account, "Chi scrive?", Tocca a te,
calendario, schede, profilo, Comunicatore) deriva da quello di Oltre la Foschia; identità grafica,
homepage e funzioni Marvel sono nuove.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `exc-boot.js` | Avvio: dati salvati, tema eroi/villain, ingresso riservato agli utenti registrati | Riquadro "in cima", per primo |
| `exc.css` | Tutta la grafica del forum (lato villain e lato eroi), homepage compresa | Riquadro "in cima" |
| `exc.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | — |

`forumfree/colori-e-stili.css` è una base di emergenza: vale solo se i file di GitHub non arrivano e
nelle pagine di errore, dove ForumFree non carica i riquadri HTML.

## L'identità

- **Retro-futuro e Y2K, caldo e da cinema**: un globo con gli anelli e lo skyline di New York disegnati
  in codice, orbite tratteggiate, stelline a quattro punte, bottoni a pillola lucidi, vetro smerigliato,
  contatori a cristalli liquidi e carte olografiche.
- **Notte = lato villain** (viola e verde), **giorno = lato eroi** (blu e rosso). Il pulsante in alto a
  destra, o quello in homepage, passa da un lato all'altro.
- Caratteri: Unbounded (titoli), Outfit (testo), Fraunces (racconto), VT323 (contatori).
- Le sezioni hanno foto vere da Unsplash, ma il colore lo regola la skin: le foto restano leggere e
  coerenti con il tema. Icone, globo, skyline e decorazioni sono disegnati in codice.

## Le schede

Una scheda è il primo messaggio di una discussione in Schede approvate (o in revisione), con righe
`Campo: valore`. Campi letti: Nome, Nome in codice, Ritratto, Affiliazione, Schieramento (Eroe,
Villain, Antieroe, Neutrale), Origine, Occupazione, Base, Età, Rango, Salute, Focus, Karma, Mischia,
Agilità, Resistenza, Vigilanza, Ego, Logica, Poteri, Debolezza, Tratti, Tag, Citazione, Volto,
Interpretato da. Parti del racconto: Aspetto, Carattere, Storia, Poteri, Legami, Moodboard.

Ogni account può avere fino a **12 personaggi** (`pgLimit` in `WG_CONFIG`). Le squadre stanno in
`exc.js`, nel blocco `VILL` (nome, sigla, colore, simbolo originale); le sezioni in
`WG_CONFIG.sections` (colore, foto, battuta).

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio
`@1a2b3c...` nell'indirizzo). Una modifica qui diventa visibile sul forum solo quando si
scrive il codice del nuovo commit nel riquadro "in cima" di ForumFree (tre volte).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto è pubblico.
- Le pubblicità e i crediti di ForumFree non vengono toccati.
- Niente loghi ufficiali Marvel: i simboli delle squadre sono disegni originali.
- Foto da Unsplash (licenza Unsplash).

Codice di Skylark. Tutti i diritti riservati.
