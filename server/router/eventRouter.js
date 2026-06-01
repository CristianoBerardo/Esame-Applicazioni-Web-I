import { Router } from "express";
import { check, validationResult } from "express-validator";
import { getEvents } from "../dao/event.js";

const eventRouter = Router();

eventRouter.get("/", async (req, res) => {
  try {
    const events = await getEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

eventRouter.get("/random", [check("limit").isNumeric()], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: "Missing or invalid limit query parameter",
      });
    }

    const events = await getEvents();

    const limit = parseInt(req.query.limit) || 1;
    const randomEvents = [];
    for (let i = 0; i < limit; i++) {
      const randomIndex = Math.floor(Math.random() * events.length);
      randomEvents.push(events[randomIndex]);
    }

    res.json(randomEvents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default eventRouter;
