import Router from "express";
import { getEvents } from "../dao/event.js";
import { addScore, getScore } from "../dao/user.js";
import { generaPartita, validate } from "../services/gameService.js";
import { randomEvents } from "../services/randomEventsService.js";

const TIME_TOLLERANCE = 5; // Tolleranza di 5 secondi
const TEMPO_GIOCO = 90; // Tempo di gioco in secondi
const MONETE = 20; // Monete assegnate per ogni evento superato

const gameRouter = Router();

gameRouter.get("/start", async (req, res) => {
  try {
    const result = await generaPartita();

    const data = Date.now();

    req.session.currentGame = {
      startedAt: data,
    };

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

gameRouter.post("/submit", async (req, res) => {
  try {
    const currentGame = req.session.currentGame;

    if (!currentGame) {
      return res.status(400).json({ error: "No active game session found." });
    }

    delete req.session.currentGame;

    const enlapsedTime = (Date.now() - currentGame.startedAt) / 1000; // Tempo in secondi

    if (enlapsedTime <= TEMPO_GIOCO + TIME_TOLLERANCE) {
      const body = req.body;

      console.log(
        "Body ricevuto njdsvfdsyiviudv in /submit:\n",
        JSON.stringify(body, null, 2),
      );

      console.log("[DEBUG] stazionePartenza:", body.stazionePartenza);
      console.log("[DEBUG] stazioneArrivo:", body.stazioneArrivo);
      console.log(
        "[DEBUG] tratteSelezionateUtente:",
        body.tratteSelezionateUtente,
      );
      console.log(
        "[DEBUG] tratteSelezionateUtente[0]:",
        body.tratteSelezionateUtente?.[0],
      );

      const result = validate(
        body.stazionePartenza,
        body.stazioneArrivo,
        body.tratteSelezionateUtente,
      );

      console.log("[DEBUG] risultato validate():", result);

      // se il percorso è valido inizio a chiamre X eventi random da associare ad ogni segmento

      // replico il comportamento della funzione eventRouter.js /random
      let events, limit;
      try {
        events = await getEvents();
        limit = body.tratteSelezionateUtente.length;
      } catch (error) {
        console.error("Error fetching events:", error);
        return res
          .status(500)
          .json({ error: "Errore nel recupero degli eventi" });
      }

      const randomEventsWithLimit = randomEvents({ limit, events });

      console.log(
        "Eventi casuali generati:\n",
        JSON.stringify(randomEventsWithLimit, null, 2),
      );

      let coins = 20;
      const randomEventsWithLimitAndCoints = randomEventsWithLimit.map(
        (event) => {
          coins += event.effect;
          return { ...event, coins };
        },
      );

      console.log(
        "Eventi con monete aggiornate:\n",
        JSON.stringify(randomEventsWithLimitAndCoints, null, 2),
      );

      const previousScore = await getScore(req.user.uId);

      let changes = 0;
      if (
        previousScore === null ||
        previousScore === undefined ||
        previousScore < coins
      ) {
        if (result.isValid === true) {
          changes = await addScore(req.user.uId, coins);
        }
        if (changes <= 0) {
          return res.status(404).json({ error: "User not found" });
        }
      }

      console.log("Risultato della validazione del percorso:", result);

      res.status(200).json({
        isValid: result.isValid,
        events: randomEventsWithLimitAndCoints,
        remainingCoins: coins,
      });
    } else {
      res.status(200).json({ isValid: false });
    }
  } catch (error) {
    console.log("[DEBUG] Errore in /submit:", error.message);
    console.log("[DEBUG] Stack trace:", error.stack);
    res.status(500).json({ error: error.message });
  }
});

export default gameRouter;
