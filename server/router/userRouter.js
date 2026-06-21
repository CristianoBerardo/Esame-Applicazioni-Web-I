import { Router } from "express";
import { check, validationResult } from "express-validator";
import { addScore, getRank, getScore } from "../dao/user.js";

const userRouter = Router();

userRouter.get("/score", async (req, res) => {
  try {
    const score = await getScore(req.user.uId);
    if (score === false) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json({ score: score });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ricevo il punteggio da inserire (non devo fare addizioni)
userRouter.patch("/score", [check("score").isNumeric()], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  let { score } = req.body;

  if (score < 0) {
    score = 0;
  }

  try {
    const changes = await addScore(req.user.uId, score);
    if (changes > 0) {
      res.json({
        message: "Score updated successfully",
        score: score,
      });
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

userRouter.get("/rank", async (req, res) => {
  try {
    const rank = await getRank();
    res.status(200).json(rank);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default userRouter;
