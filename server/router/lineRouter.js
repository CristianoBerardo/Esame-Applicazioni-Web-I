import { Router } from "express";
import { getLine, getLines } from "../dao/line.js";
import { getAllLinesStations, getStationsByLine } from "../dao/line_station.js";

const lineRouter = Router();

lineRouter.get("/", async (req, res) => {
  try {
    if (req.query.include === "stations") {
      const linesStations = await getAllLinesStations();
      return res.json(linesStations);
    }
    const lines = await getLines();
    res.json(lines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

lineRouter.get("/:lId/stations", async (req, res) => {
  try {
    const stations = await getStationsByLine(req.params.lId);
    res.json(stations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

lineRouter.get("/:lId", async (req, res) => {
  try {
    const line = await getLine(req.params.lId);
    if (!line) {
      return res.status(404).json({ error: "Line not found" });
    }
    res.json(line);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default lineRouter;
