# Canti – canzoniere della messa

App web installabile (PWA) per Android e iOS con testi e accordi dei canti.
Tutto è in `index.html`, senza dipendenze da installare.

## Funzioni
- **Ricerca istantanea** per titolo, numero, parole del testo, autore o momento (filtri Ingresso, Comunione…).
- **Trasposizione** a mezzi toni, notazione **italiana (Do Re Mi)** o **anglosassone (C D E)**, accordi mostrabili/nascondibili, dimensione del testo.
- **Scalette** per la messa: canti in ordine con il momento liturgico, tonalità salvata per ogni canto, scorrimento con le frecce o con uno swipe, condivisione dell'elenco su WhatsApp.
- **Scansione da foto (OCR)**: riconosce testo e accordi scritti sopra le parole e li converte in formato ChordPro modificabile. Usa [Tesseract.js](https://github.com/naptha/tesseract.js) caricato al primo uso (serve internet solo quella volta).
- **Converti** testi incollati con gli accordi sulla riga sopra.
- **Offline** grazie al service worker; schermo sempre acceso mentre si legge.
- **Backup** JSON (export/import) per salvare i dati e passarli agli altri del coro; import di file ChordPro `.cho`/`.txt`.

## Archivio comune del coro
- I canti comuni sono nel file `canti.json` di questa cartella. L'app lo scarica a ogni apertura (con internet) e lo tiene per l'uso offline.
- Ognuno può aggiungere canti **personali** (segnati “mio”) o modificare un canto comune (“modificato”): restano solo sul suo telefono e si possono riportare alla versione comune.
- **Per aggiornare l'archivio**: nell'app vai in *Opzioni → Archivio comune → Per chi gestisce l'archivio → Esporta archivio comune*. Il file `canti.json` contiene tutti i canti che vedi (comuni, tuoi personali e tue modifiche). Caricalo su GitHub in `canti/` con *Add file → Upload files*, sostituendo il vecchio, e fai *Commit changes*. Dopo un paio di minuti tutti lo ricevono.

## Pubblicazione
1. Su GitHub: *Settings → Pages* → pubblica dal branch scelto (cartella root).
2. L'app sarà su `https://<utente>.github.io/pinescore/canti/`.
3. Dal telefono apri il link e scegli **Aggiungi a schermata Home** (Safari su iPhone: pulsante Condividi).

Per pubblicare una nuova versione cambia `VERSION` in `sw.js`, così i telefoni scaricano l'aggiornamento.

## Formato dei canti (ChordPro)
```
{c: Strofa}
[Re]Si apre il [La]cielo sui nostri [Sim]tetti,
{soc}
[Sol]Luce del mat[Re]tino...
{eoc}
```

I canti personali, le modifiche e le scalette restano nel browser del telefono (localStorage): fai un backup ogni tanto.
Molti canti liturgici sono protetti da diritto d'autore. Su GitHub Pages `canti.json` è leggibile da chiunque abbia il link: per i testi protetti valuta un archivio con accesso riservato (database condiviso con login).
