[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/iZes9Qfg)

# Esame #1: "Ultima Corsa"

## Studente: s361566 BERARDO CRISTIANO

## Come eseguire il progetto

1. Clonare il repository
2. Eseguire `npm install` nella directory del client e del server

   ```shell
   cd client
   npm install

   cd ../server
   npm install
   ```

3. Eseguire `npm run dev` nella directory del client e del server

   ```shell
   cd client
   npm run dev

   cd ../server
   npm run dev
   ```

## Debug mode

Per facilitare lo sviluppo di questo gioco ho implementato una modalità di debug che permette di visualizzare a frontend tutti i percorsi possibili tra la
stazione di partenza e quella di arrivo.

Per abilitarla:

1. Aprire il file `client\src\config\debug_mode.js`
2. Impostare il valore della variabile `DEBUG_MODE` su `true`

## React Client Application Routes

- Route `/`: Pagina iniziale, non è possibile accedervi se non si è loggati. Si può vedere solo la classifica se non loggati altrimenti si visualizza la mappa della metropolitana di Vienna e cliccando _**Inizia partita**_ si viene portati alla pagina di gioco.
- Route `/login`: Pagina di login, permette agli utenti registrati di accedere all'applicazione.
- Route `/classifica`: Pagina che permette di visualizzare le posizioni degli utenti dell'applicazione in base a quante monete hanno raccolto fino a quel momento.
- Route `/regole`: Pagina che mostra le regole del gioco.
- Route `/percorso`: Pagina di gioco che visualizza la mappa della metropolitana di Vienna contenente solo i puntini delle stazioni. Il giocatore deve selezionare i tratti in accordo alla stazione di partenza e di arrivo proposte dall'applicazione.
- Route `/eventi`: Pagina che mostra gli eventi per ogni tratta. Se non è corretta la tratta viene visualizzato solo un messaggio.
- Route `*`: Pagina di errore, viene visualizzata quando l'utente prova ad accedere a una route non esistente.

## API Server

## /api/v1/sessions

- POST `/api/v1/sessions`
  - Request body: `{
    "username": "mozart@gmail.com",
    "password": "mozart@gmail.com"
}`
  - Response `201`: user object `{
    "uId": 1,
    "nickname": "MozartGamer",
    "score": 0
}`
  - Response `401`: `{ "error": "Unauthorized" }`

- GET `/api/v1/sessions`
  - No parameters
  - Response `200`: user object `{
    "uId": 1,
    "nickname": "MozartGamer",
    "score": 15
}`
  - Response `401`: `{ "error": "Not authenticated" }`

- DELETE `/api/v1/sessions`
  - No parameters
  - Response `200`: `{ "message": "Logged out successfully" }`

---

## /api/v1/events

- GET `/api/v1/events`
  - No parameters
  - Response `200`: array di oggetti del tipo `[{
    "eId": 1,
    "description": "Viaggio tranquillo",
    "effect": 0
}]`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/events/random` o GET `/api/v1/events/random?limit=X`
  - Query parameters: `limit` (numeric, required) — numero di eventi casuali da restituire.
  - Response `200`: array di oggetti del tipo `[{
    "eId": 12,
    "description": "Passeggero simpatico",
    "effect": 1
}]`
  - Response `400`: `{ "errors": "Missing or invalid limit query parameter" }`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `500`: `{ "error": "string" }`

---

## /api/v1/users

- GET `/api/v1/users/score`
  - Richiesta sessione autenticata
  - Response `200`: `{ "score": number }`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `404`: `{ "error": "User not found" }`
  - Response `500`: `{ "error": "string" }`

- PATCH `/api/v1/users/score`
  - Request body: `{
    "score": 0
}` deve essere un numero; se < 0 viene memorizzato come `0`
  - Response `200`: `{
    "message": "Score updated successfully",
    "score": 0
}`
  - Response `400`: `{
    "errors": [
        {
            "type": "field",
            "msg": "Invalid value",
            "path": "score",
            "location": "body"
        }
    ]
}`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `404`: `{ "error": "User not found" }`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/users/rank`
  - No parameters
  - Response `200`: array della classifica globale `[{
    "uId": 3,
    "nickname": "FranzNewbie",
    "score": 10
}]`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `500`: `{ "error": "string" }`

---

## /api/v1/routes

- GET `/api/v1/routes`
  - No parameters
  - Response `200`: array di oggetti del tipo `[{
    "rId": 1,
    "s1": {
        "sId": 9,
        "name": "Taubstummengasse"
    },
    "s2": {
        "sId": 1,
        "name": "Karlsplatz"
    }
}, ... ]`
- Response `401`: `{ "error": "Unauthorized" }`
- Response `500`: `{ "error": "string" }`

---

## /api/v1/stations

- GET `/api/v1/stations`
  - No parameters
  - Response `200`: array di oggetti del tipo `[{
    "sId": 1,
    "name": "Karlsplatz"
}]`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/stations/:sId`
  - Path parameters: `sId` — station ID
  - Response `200`: oggetto stazione `{
    "sId": 1,
    "name": "Karlsplatz"
}`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `404`: `{ "error": "Station not found" }`
  - Response `500`: `{ "error": "string" }`

- POST `/api/v1/stations`
  - Request body: `{
    "sIds" : [1,2,3,13]
}` — array di sIds
  - Response `200`: array di oggetti del tipo `[{
    "sId": 1,
    "name": "Karlsplatz"
}]`
  - Response `400`: `{ "error": "sIds must be an array" }`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `500`: `{ "error": "string" }`

---

## /api/v1/lines

- GET `/api/v1/lines` o GET `/api/v1/lines?include=stations`
  - Query parameters: `include` (optional) — se viene inserito `"stations"`, ritorna ogni linea con le stazioni annidate.
  - Response `200` (default): array of line objects `[ {
    "lId": 1,
    "name": "U1 - Rossa"
}]`
  - Response `200` (include=stations): `[{
"lId": 1,
"stations": [
    {
        "sId": 1,
        "name": "Karlsplatz"
    }]
   }]`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/lines/:lId`
  - Path parameters: `lId`
  - Response `200`: line object `{
    "lId": 1,
    "name": "U1 - Rossa"
}`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `404`: `{ "error": "Line not found" }`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/lines/:lId/stations`
  - Path parameters: `lId`
  - Response `200`: arrray del tipo `{"lId": "4",
"stations": [
    {
        "sId": 1,
        "name": "Karlsplatz"
    }]}`, se la linea non esiste ritorna un array vuoto.
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `500`: `{ "error": "string" }`

---

## /api/v1/game

- GET `/api/v1/game/start`
  - No parameters
  - Response `200`: game object `{
    "stazioneInizioId": 4,
    "stazioneFineId": 6,
    "percorsiPossibili": [
        [
            4,
            10,
            1,
            2,
            3,
            12,
            6
        ],
    ]
}`
  - Response `401`: `{ "error": "Unauthorized" }`
  - Response `500`: `{ "error": "string" }`

## Database Tables

- Table `users` - contiene gli utenti registrati con credenziali (`uId`, `nickname`, `email`, `password`, `salt`) e punteggio (`score`)
- Table `events` - contiene gli eventi di gioco con una descrizione (`description`) e un effetto numerico (`effect`, da -4 a +4)
- Table `stations` - contiene le stazioni con nome (`name`)
- Table `lines` - contiene le linee di trasporto con nome (`name`)
- Table `line_stations` - tabella di associazione molti-a-molti tra `lines` e `stations`
- Table `routes` - contiene i tratti tra due stazioni (`s1Id`, `s2Id`)

## Main React Components

- `RouteTable` (in `client/src/components/RouteTable.jsx`): Componente genitore che contiene 3 figli per migliorare leggibilità del codice.
  - `MetroAndStations`: Visualizza la mappa con i soli puntini e le stazioni di arrivo e di partenza che il gioco ha selezionato per il giocatore.
  - `SelectRoutes`: Permette la selezione dei vari tratti bidirezionali e li aggiunge in una lista di tratti selezionati.
  - `SelectedRoutes`: Visualizza i tratti selezionati. Permette di inviare i tratti selezionati o di rimuoverli tutti.
- `EventPage` (in `client/src/components/EventPage.jsx`): Visualizza gli eventi associati a ciascuna tratta in maniera sequenzale. Se la tratta non è corretta tutte le monete vengono perse.

## Screenshot

### Home page (non loggato)

![Screenshot](./img/0.png)

### Login page

![Screenshot](./img/1.png)

### Home page (loggato)

![Screenshot](./img/2-V2.png)

### Schermata di gioco

![Screenshot](./img/3-V2.png)

### Schermata di gioco con debug mode attiva

![Screenshot](./img/4-V2-con_debug_attivo.png)

### Schermata visualizzazione eventi e risultato finale

![Screenshot](./img/5.png)

### Classifica

![Screenshot](./img/6-V3.png)

> NOTA: In classifica non viene mostrato MozartGamer perché non ha mai fatto una partita (account appena creato).

### Regole di gioco

![Screenshot](./img/7.png)

### Pagina non esistente

![Screenshot](./img/8-V2-Url_non_esistente.png)

## Users Credentials

- nickname: mozart@gmail.com, password: mozart@gmail.com (nuovo utente, score 0)
- nickname: sissi@gmail.com, password: sissi@gmail.com (utente con score 120)
- nickname: franz@gmail.com, password: franz@gmail.com (utente con score 55)

## Use of AI Tools

- Gemini 3.1 Pro:
  1. Generare lo script da eseguire con SQLiteStudio per creare il database e popolarlo con i dati della metropolitana di Vienna. Ho verificato con la mappa davanti che avesse inseito correttamente le stazioni, linee e collegamenti da me richiesti.
  2. Confronto per verificare la correttezza di alcune REST API che avevo scritto ma sapevo che non rispettavano le caratteristiche REST.
     Ad esempio:
     - `GET /api/v1/events/random-event` è stata corretta in `GET /api/v1/events/random?limit=X`
     - `GET /api/v1/lines-stations` è stata corretta in `GET /api/v1/lines?include=stations`
  3. Debug di funzioni + generazione di log per vedere il comportamento in particolare di `validateUserRoutes`
  4. Debug per capire errori lato console browser del tipo `<p>` all'interno di un altro `<p>`
  5. Aiuto nella scrittura `gameService.js` per la generazione del grafo.

- Gemini 3.1 Flash-Lite
  1. Aiuto nel capire le Beast Practices per il nome corretto delle cartelle
  2. Aiuto nel trovare className di React-Bootstrap

- Claude Sonnet 4.6 Max:
  1. Generazione delle regole di gioco in formato HTML
  2. Trovare errori nel README.md
