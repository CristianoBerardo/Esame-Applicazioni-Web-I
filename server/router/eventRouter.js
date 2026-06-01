import { Router } from "express";
import { getEvent, getEvents, getNumerOfEvents } from "../dao/event.js";

const eventRouter = Router();

eventRouter.get("/", async (req, res) => {
  try {
    const events = await getEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

eventRouter.get("/random-event", async (req, res) => {
  try {
    const { first_id_event, last_id_event } = await getNumerOfEvents();
    const randomId =
      Math.floor(Math.random() * (last_id_event - first_id_event + 1)) +
      first_id_event;
    const event = await getEvent(randomId);
    res.json({
      // eId: event.eId,
      description: event.description,
      effect: event.effect,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default eventRouter;
