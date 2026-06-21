import { Router } from "express";
import { check, validationResult } from "express-validator";
import { getEvents } from "../dao/event.js";
import { randomEvents } from "../services/randomEventsService.js";

const eventRouter = Router();

eventRouter.get("/", async (req, res) => {
  try {
    const events = await getEvents();
    res.status(200).json(events);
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

    res.status(200).json(randomEvents({ limit, events }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default eventRouter;
