# CiorlagaChurchBand – canzoniere della messa

App web installabile (PWA) per Android e iOS con testi e accordi dei canti.
Tutto è in `index.html`, senza dipendenze da installare.

## Funzioni
- **Ricerca istantanea** per titolo, numero, parole del testo, autore o momento (filtri Ingresso, Comunione…).
- **Trasposizione** a mezzi toni, notazione **italiana (Do Re Mi)** o **anglosassone (C D E)**, accordi mostrabili/nascondibili, dimensione del testo.
- **Scalette** per la messa: canti in ordine con il momento liturgico, tonalità salvata per ogni canto, scorrimento con le frecce o con uno swipe, condivisione dell'elenco su WhatsApp.
- **Scansione da foto (OCR)**: riconosce testo e accordi scritti sopra le parole e li converte in formato ChordPro modificabile. Usa [Tesseract.js](https://github.com/naptha/tesseract.js) caricato al primo uso (serve internet solo quella volta).
  Prima della lettura la foto viene preparata: ritaglio del foglio, luce resa uniforme (via ombre e angoli scuri) e raddrizzatura automatica se il foglio è storto; le parole lette con poca sicurezza (macchie, bordi) vengono scartate.
  Per gli accordi (anche scritti a mano) l'app applica le regole del coro: sono le 7 note italiane *Do Re Mi Fa Sol La Si* con `-`, `+`, `b`, `#`, `m` e numeri (`7`, `4`, `7/4`…), su una riga a parte sopra il testo. Le righe di accordi vengono rilette ammettendo solo questi caratteri e le letture sbagliate tipiche (`5ol`, `Rc`, `M1`, `Lo`, `D0`, `So/`, `Mi–`…) sono corrette in automatico. Tra `[ ]` finiscono solo accordi italiani validi: quelli in notazione inglese vengono tradotti (`A7` → `La7`) e quando l'app non è sicura (es. legge `to`) segna il punto con `‹?1›` e, sopra l'editor, mostra il riquadro **Accordi da controllare** con il pezzetto di foto e l'accordo più probabile: si conferma con *Inserisci* o si toglie con *Scarta*. I segnaposto rimasti spariscono al salvataggio. Prima di scattare si può indicare la **tonalità** del canto (facoltativa): l'app la usa per proporre gli accordi più probabili, segnala da controllare gli accordi fuori tonalità letti con poca sicurezza e la scrive nel campo *Tonalità*.
- **Converti** testi incollati con gli accordi sulla riga sopra.
- **Offline** grazie al service worker; schermo sempre acceso mentre si legge.
- **Backup** JSON (export/import) per salvare i dati e passarli agli altri del coro; import di file ChordPro `.cho`/`.txt`.

## Archivio comune del coro
- I canti comuni sono nel file `canti.json` nella cartella principale di questo repository. L'app lo scarica a ogni apertura (con internet) e lo tiene per l'uso offline.
- Ognuno può aggiungere canti **personali** (segnati “mio”) o modificare un canto comune (“modificato”): restano solo sul suo telefono e si possono riportare alla versione comune.
- **Proporre canti**: chiunque, in *Opzioni → Proponi i tuoi canti*, scrive il proprio nome e preme *Invia i miei canti al coro*. Ottiene un piccolo file (`proposta-nome-data.json`) con i suoi canti nuovi e modificati da mandare su WhatsApp o per email a chi gestisce l'archivio.
- **Aggiornare l'archivio** (una sola persona): *Opzioni → Gestione dell'archivio → Gestisci l'archivio*. Si caricano i file ricevuti (anche più insieme); l'app li confronta con l'archivio attuale e li divide in *canti nuovi* e *canti modificati* (con le differenze riga per riga). I canti già presenti e uguali vengono ignorati; se più persone propongono lo stesso canto si sceglie quale versione tenere. Le proposte fatte su questo telefono compaiono già nell'elenco. Poi si preme **☁️ Carica su GitHub**: l'app pubblica direttamente il nuovo `canti.json` (cifrato) e dopo un paio di minuti tutti lo ricevono. In alternativa *⬇︎ Scarica il file* e lo si carica a mano con *Add file → Upload files*, sostituendo il vecchio, e *Commit changes*.
- **Collegare GitHub** (una volta sola, solo sul telefono di chi gestisce l'archivio): in *Gestisci l'archivio* tocca *collega GitHub* e segui i passi. Su GitHub crea una chiave in *Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token*: *Only select repositories* → `CiorlagaChurchBand`, *Permissions → Contents: Read and write*, scadenza a piacere. Copia la chiave (`github_pat_…`) e incollala nell'app. La chiave resta solo su quel telefono e può scrivere solo in questo repository; non mandarla a nessuno. Quando scade l'app chiede di ricollegare; *Scollega GitHub* la cancella dal telefono.
- **Togliere canti**: nella stessa schermata, sezione *Togli canti dall'archivio*, si spuntano i canti da eliminare (c'è una ricerca). Creando il nuovo `canti.json`, l'app ci mette dentro anche un **backup**: l'archivio completo com'era prima dell'ultima cancellazione.
- **Recuperare canti tolti**: sezione *Archivio di backup → Recupera archivio di backup*. I canti che mancano tornano nell'elenco dei *Canti nuovi*: si scelgono quelli da riportare e si crea di nuovo `canti.json`. Mantengono il loro identificativo, quindi ricompaiono anche nelle scalette in cui erano.

## Cancellare con lo swipe (solo chi gestisce l'archivio)
- In *Opzioni → Gestione dell'archivio* attiva **Gestisco io l'archivio**: nell'elenco dei canti, strisciando un canto verso sinistra compare il cestino.
- Un canto **personale** viene cancellato subito (con *Annulla* per qualche secondo).
- Un canto **comune** viene segnato “da togliere”: sparisce dal tuo elenco e risulta già spuntato in *Gestisci l'archivio → Togli canti*. Per tutti gli altri sparisce quando crei e carichi il nuovo `canti.json`. Finché non lo fai, il riquadro 🗑️ nella pagina dei canti permette di annullare.
- L'elenco dei canti è in ordine alfabetico (senza badare ad accenti e maiuscole).

## Archivio protetto da password
- `canti.json` su GitHub è **cifrato** (AES-GCM con chiave derivata dalla password tramite PBKDF2-SHA256, 250.000 iterazioni): chi lo apre da internet vede solo caratteri illeggibili.
- Ogni membro del coro inserisce la **password del coro** una volta sola (*Opzioni → Inserisci password*, oppure dal riquadro 🔒 nella pagina dei canti). Poi l'app scarica e aggiorna l'archivio da sola, anche per l'uso offline.
- Chi gestisce l'archivio sceglie la password la prima volta che crea o carica l'archivio; il file viene sempre creato cifrato.
- **Cambiare password**: *Gestisci l'archivio → Cambia password*, poi carica l'archivio. Fino al caricamento l'app usa ancora la vecchia; dopo, comunica la nuova al coro (chi ha la vecchia vede l'avviso 🔒 e la reinserisce).
- **Non perdere la password**: senza, il `canti.json` su GitHub non si apre più. Il telefono di chi gestisce l'archivio ne conserva comunque una copia leggibile.
- Il `canti.json` iniziale (con i tre canti di esempio) non è cifrato: lo diventa al primo caricamento.

## Pubblicazione
1. Su GitHub: *Settings → Pages* → *Deploy from a branch* → `main`, cartella `/ (root)` → *Save*.
2. L'app sarà su https://giovanninidavid.github.io/CiorlagaChurchBand/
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
Molti canti liturgici sono protetti da diritto d'autore: l'archivio è cifrato proprio perché resti a uso interno del coro. Non pubblicare la password e non caricare su GitHub archivi non cifrati con testi protetti.
