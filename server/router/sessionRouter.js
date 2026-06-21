import { Router } from "express";
import passport from "passport";

const sessionRouter = Router();

sessionRouter.post("/", passport.authenticate("local"), function (req, res) {
  return res.status(201).json(req.user);
});

sessionRouter.get("/", (req, res) => {
  if (req.isAuthenticated()) {
    res.status(200).json(req.user);
  } else res.status(401).json({ error: "Not authenticated" });
});

sessionRouter.delete("/", (req, res) => {
  req.logout(() => {
    res.status(200).json({
      message: "Logged out successfully",
    });
  });
});

export default sessionRouter;
