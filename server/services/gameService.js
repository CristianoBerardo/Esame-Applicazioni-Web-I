function buildAdjacencyList(rotte) {
  const graph = new Map();

  rotte.forEach((rotta) => {
    const s1 = rotta.s1.sId;
    const s2 = rotta.s2.sId;

    // Se la stazione 1 non esiste ancora nel grafo, inizializzala
    if (!graph.has(s1)) graph.set(s1, []);
    // Se la stazione 2 non esiste ancora, inizializzala
    if (!graph.has(s2)) graph.set(s2, []);

    // Poiché il grafo è NON orientato, il collegamento vale in entrambi i sensi
    graph.get(s1).push(s2);
    graph.get(s2).push(s1);
  });

  return graph;
}

function findValidEndStations(stazioneInizio, graph, minDistance = 4) {
  const distances = {}; // Tiene traccia della distanza da stazioneInizio a ogni stazione
  const queue = [stazioneInizio]; // Coda per la BFS
  const candidatiValidi = [];

  // La stazione di partenza ha distanza 0 da se stessa
  distances[stazioneInizio] = 0;

  while (queue.length > 0) {
    const attuale = queue.shift(); // Estrae il primo elemento dalla coda
    const distAttuale = distances[attuale];

    // Prendi i vicini della stazione attuale
    const vicini = graph.get(attuale) || [];

    for (const vicino of vicini) {
      // Se il vicino non è ancora stato visitato
      if (distances[vicino] === undefined) {
        // La sua distanza sarà la distanza della stazione attuale + 1
        distances[vicino] = distAttuale + 1;
        queue.push(vicino); // Aggiungi alla coda per esplorare i suoi vicini dopo

        // Se rispetta il requisito delle 3 fermate, lo salviamo come candidato
        if (distances[vicino] >= minDistance) {
          candidatiValidi.push(vicino);
        }
      }
    }
  }

  return candidatiValidi;
}

/**
 * Trova tutti i percorsi possibili tra una stazione di inizio e una di fine.
 * Ritorna un array di array, dove ogni sotto-array è un percorso (es. [[1, 2, 4], [1, 3, 4]])
 */
function findAllPaths(stazioneInizio, stazioneFine, graph) {
  const allPaths = [];
  const visited = new Set(); // Per evitare cicli infiniti nello stesso percorso

  // Funzione ricorsiva interna per la DFS
  function dfs(nodoCorrente, percorsoCorrente) {
    // Segna il nodo come visitato per questo specifico percorso
    visited.add(nodoCorrente);
    percorsoCorrente.push(nodoCorrente);

    // Caso base: siamo arrivati a destinazione
    if (nodoCorrente === stazioneFine) {
      // Trovato! Ne facciamo una copia superficiale e lo salviamo
      allPaths.push([...percorsoCorrente]);
    } else {
      // Se non siamo arrivati, esploriamo i vicini
      const vicini = graph.get(nodoCorrente) || [];
      for (const vicino of vicini) {
        // Visitiamo il vicino solo se non ci siamo già passati in questo percorso
        if (!visited.has(vicino)) {
          dfs(vicino, percorsoCorrente);
        }
      }
    }

    // Backtracking: abbiamo finito di esplorare questo nodo per questo percorso.
    // Lo rimuoviamo dal percorso e dai visitati così altre ramificazioni possono usarlo.
    percorsoCorrente.pop();
    visited.delete(nodoCorrente);
  }

  // Facciamo partire la ricerca
  dfs(stazioneInizio, []);

  return allPaths;
}

import { getRoutes } from "../dao/route.js";

export const generaPartita = async () => {
  // 1. Recupera i segmenti dal DB tramite il DAO
  const rotte = await getRoutes();

  // 2. Costruisci il grafo in memoria
  const graph = buildAdjacencyList(rotte);

  // Ottieni la lista di tutte le stazioni uniche presenti nel grafo
  const tutteLeStazioni = Array.from(graph.keys());

  if (tutteLeStazioni.length < 2) {
    throw new Error(
      "Non ci sono abbastanza stazioni nel database per iniziare una partita.",
    );
  }

  let stazioneInizio;
  let candidatiValidi = [];
  let tentativi = 0;

  // 3. Ciclo di sicurezza: seleziona una partenza random e cerca gli arrivi validi.
  // Se una stazione isolata non ha fermate a dist >= 3, ne pesca un'altra.
  while (candidatiValidi.length === 0 && tentativi < tutteLeStazioni.length) {
    const randomIndex = Math.floor(Math.random() * tutteLeStazioni.length);
    stazioneInizio = tutteLeStazioni[randomIndex];

    candidatiValidi = findValidEndStations(stazioneInizio, graph, 3);
    tentativi++;
  }

  // Se dopo aver girato tutte le stazioni non troviamo combinazioni (es. grafo troppo piccolo)
  if (candidatiValidi.length === 0) {
    return {
      error:
        "Impossibile trovare due stazioni distanti almeno 3 fermate nella rete attuale.",
    };
  }

  // 4. Scegli randomicamente una sola stazione tra i candidati validi rimasti
  const randomCandidatoIndex = Math.floor(
    Math.random() * candidatiValidi.length,
  );
  const stazioneFine = candidatiValidi[randomCandidatoIndex];

  // 5. TROVA TUTTI I PERCORSI POSSIBILI TRA LE DUE STAZIONI
  const percorsiPossibili = findAllPaths(stazioneInizio, stazioneFine, graph);

  // Restituisci i dati della partita
  return {
    stazioneInizioId: stazioneInizio,
    stazioneFineId: stazioneFine,
    percorsiPossibili: percorsiPossibili, // Aggiunto questo!
  };
};
