import { Router } from "express";
import { getStation, getStations, getStationsByIds } from "../dao/station.js";

const stationsRouter = Router();

stationsRouter.get("/", async (req, res) => {
  try {
    const stations = await getStations();
    res.status(200).json(stations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

stationsRouter.get("/:sId", async (req, res) => {
  try {
    const station = await getStation(req.params.sId);
    if (!station) {
      return res.status(404).json({ error: "Station not found" });
    }
    res.status(200).json(station);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

stationsRouter.post("/", async (req, res) => {
  try {
    const sIds = req.body.sIds;
    if (!sIds || !Array.isArray(sIds)) {
      return res.status(400).json({ error: "sIds must be an array" });
    }
    const stations = await getStationsByIds(sIds);
    res.status(200).json(stations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default stationsRouter;
