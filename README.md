[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/iZes9Qfg)

# Esame #1: "Ultima Corsa"

## Studente: s361566 BERARDO CRISTIANO

## React Client Application Routes

- Route `/`: page content and purpose
- Route `/something/:param`: page content and purpose, param specification
- ...

## API Server

- POST `/api/something`
  - request parameters and request body content
  - response body content
- GET `/api/something`
  - request parameters
  - response body content
- POST `/api/something`
  - request parameters and request body content
  - response body content
- ...

## Database Tables

- Table `users` - contains xx yy zz
- Table `something` - contains ww qq ss
- ...

## Main React Components

- `ListOfSomething` (in `List.js`): component purpose and main functionality
- `GreatButton` (in `GreatButton.js`): component purpose and main functionality
- ...

(only _main_ components, minor ones may be skipped)

## Screenshot

![Screenshot](./img/screenshot.jpg)

## Users Credentials

- username: mozart@gmail.com, password: mozart@gmail.com (nuovo utente, score 0)
- username: sissi@gmail.com, password: sissi@gmail.com (utente con score 120)
- username: franz@gmail.com, password: franz@gmail.com (utente con score 55)

## Use of AI Tools

Briefly describe whether you used any AI tools (e.g., ChatGPT, GitHub Copilot, Claude) while working on this project, for which purposes (e.g., clarifying concepts, debugging, generating code), and how you verified or adapted their output.
If you did not use any AI tools, simply state so.

- Gemini Pro:
  1. Generare lo script da eseguire con SQLiteStudio per creare il database e popolarlo con i dati della metropolitana di Vienna. Ho verificato con la mappa davanti che avesse inseito correttamente le stazioni, linee e collegamenti richiesti.
  2. Confronto per verificare la correttezza di alcune REST API che avevo scritto ma sapevo che non rispettavano le caratteristiche REST.
     Ad esempio:
     - `GET /api/v1/events/random-event` è stata corretta in `GET /api/v1/events/random?limit=X`
     - `GET /api/v1/lines-stations` è stata corretta in `GET /api/v1/lines?include=stations`
  3. Debug di funzioni + generazione di log per vedere il comportamento in particolare di `validateUserRoutes`

- Claude:
  1. Generazione delle regole di gioco in formato HTML
