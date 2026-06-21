import { Router } from "express";
import { getRoutes } from "../dao/route.js";


const routeRouter = Router();

routeRouter.get("/", async (req, res) => {
  try {
    const routes = await getRoutes();
    res.status(200).json(routes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default routeRouter;