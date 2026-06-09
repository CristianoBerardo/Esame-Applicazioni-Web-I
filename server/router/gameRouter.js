import Router from "express";
import { generaPartita } from "../services/gameService.js";

const gameRouter = Router();

gameRouter.get("/start", async (req, res) => {
  const result = await generaPartita();
  res.json({ result });
});

export default gameRouter;