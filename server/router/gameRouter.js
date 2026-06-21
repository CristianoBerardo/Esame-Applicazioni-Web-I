import Router from "express";
import { generaPartita } from "../services/gameService.js";

const gameRouter = Router();

gameRouter.get("/start", async (req, res) => {
  try {
    const result = await generaPartita();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default gameRouter;
