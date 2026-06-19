[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/iZes9Qfg)

# Esame #1: "Ultima Corsa"

## Studente: s361566 BERARDO CRISTIANO

## React Client Application Routes

- Route `/`: Pagina iniziale, non è possibile accedervi se non si è loggati. Si può vedere solo la classifica se non loggati altrimenti si visualizza la mappa della metropolitana di Vienna e cliccando _**Inizia partita**_ si viene portati alla pagina di gioco.
- Route `/login`: Pagina di login, permette agli utenti registrati di accedere all'applicazione.
- Route `/classifica`: Pagina che permette di visualizzare le posizioni degli utenti dell'applicazione in base a quante monete hanno raccolto fino a quel momento.
- Route `/regole`: Pagina che mostra le regole del gioco.
- Route `/percorso`: Pagina di gioco che visualizza la mappa della metropolitana di Vienna contenente solo i puntini delle stazioni. Il giocatore deve selezionare i tratti in accordo alla stazione di partenza e di arrivo proposte dall'applicazione.
- Route `/eventi`: Pagina che mostra gli eventi per ogni tratta. Se non è corretta la tratta viene visualizzato solo un messaggio.
- Route `/*`: Pagina di errore, viene visualizzata quando l'utente prova ad accedere a una route non esistente.

## API Server

## /api/v1/sessions

- POST `/api/v1/sessions`
  - Request body: `{ "username": "string", "password": "string" }`
  - Response `201`: user object `{ uId, username, ... }`
  - Response `401`: `{ "error": "Unauthorized" }`

- GET `/api/v1/sessions`
  - No parameters
  - Response `200`: user object `{ uId, username, ... }`
  - Response `401`: `{ "error": "Not authenticated" }`

- DELETE `/api/v1/sessions`
  - No parameters
  - Response `200`: `{ "message": "Logged out successfully" }`

---

## /api/v1/events

- GET `/api/v1/events`
  - No parameters
  - Response `200`: array of event objects `[{ eId, name, ... }]`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/events/random`
  - Query parameters: `limit` (numeric, required) — number of random events to return
  - Response `200`: array of event objects `[{ eId, name, ... }]`
  - Response `400`: `{ "errors": "Missing or invalid limit query parameter" }`
  - Response `500`: `{ "error": "string" }`

---

## /api/v1/users

- GET `/api/v1/users/score`
  - No parameters (requires authenticated session)
  - Response `200`: `{ "score": number }`
  - Response `404`: `{ "error": "User not found" }`
  - Response `500`: `{ "error": "string" }`

- PATCH `/api/v1/users/score`
  - Request body: `{ "score": number }` (must be numeric; if negative, stored as `0`)
  - Response `200`: `{ "message": "Score updated successfully", "score": number }`
  - Response `400`: `{ "errors": [{ "msg": "string", "param": "score", ... }] }`
  - Response `404`: `{ "error": "User not found" }`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/users/rank`
  - No parameters
  - Response `200`: array of ranked users `[{ uId, username, score, ... }]`
  - Response `500`: `{ "error": "string" }`

---

## /api/v1/routes

- GET `/api/v1/routes`
  - No parameters
  - Response `200`: array of route objects `[{ rId, name, ... }]`
  - Response `500`: `{ "error": "string" }`

---

## /api/v1/stations

- GET `/api/v1/stations`
  - No parameters
  - Response `200`: array of station objects `[{ sId, name, ... }]`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/stations/:sId`
  - Path parameters: `sId` — station ID
  - Response `200`: station object `{ sId, name, ... }`
  - Response `404`: `{ "error": "Station not found" }`
  - Response `500`: `{ "error": "string" }`

- POST `/api/v1/stations`
  - Request body: `{ "sIds": ["string", "string", ...] }` — array of station IDs
  - Response `200`: array of station objects `[{ sId, name, ... }]`
  - Response `400`: `{ "error": "sIds must be an array" }`
  - Response `500`: `{ "error": "string" }`

---

## /api/v1/lines

- GET `/api/v1/lines`
  - Query parameters: `include` (optional) — if set to `"stations"`, returns each line with its associated stations
  - Response `200` (default): array of line objects `[{ lId, name, ... }]`
  - Response `200` (include=stations): array of line objects with nested stations `[{ lId, name, stations: [...] }]`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/lines/:lId`
  - Path parameters: `lId` — line ID
  - Response `200`: line object `{ lId, name, ... }`
  - Response `404`: `{ "error": "Line not found" }`
  - Response `500`: `{ "error": "string" }`

- GET `/api/v1/lines/:lId/stations`
  - Path parameters: `lId` — line ID
  - Response `200`: array of station objects `[{ sId, name, ... }]`
  - Response `500`: `{ "error": "string" }`

---

## /api/v1/game

- GET `/api/v1/game/start`
  - No parameters
  - Response `200`: game object `{ ... }` (result of generated game)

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
- `EventPage` (in `client/src/components/EventPage.jsx`): component purpose and main functionality

## Screenshot

![Screenshot](./img/0.png)
![Screenshot](./img/1.png)
![Screenshot](./img/2-V2.png)
![Screenshot](./img/3-V2.png)
![Screenshot](./img/4-V2-con_debug_attivo.png)

> Questa immagine mostra la debug mode attiva, infatti vengono visualizzati gli ID delle stazioni in alto a destra e affianco ad ogni tratta.

![Screenshot](./img/5.png)
![Screenshot](./img/6.png)
![Screenshot](./img/7.png)
![Screenshot](./img/8-Url_non_esistente.png)

> Questa immagine mostra una pagina che non esiste.

## Users Credentials

- username: mozart@gmail.com, password: mozart@gmail.com (nuovo utente, score 0)
- username: sissi@gmail.com, password: sissi@gmail.com (utente con score 120)
- username: franz@gmail.com, password: franz@gmail.com (utente con score 55)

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
