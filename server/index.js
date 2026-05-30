// imports
import cors from "cors";
import express from "express";
import session from "express-session";
import morgan from "morgan";
import passport from "passport";
import LocalStrategy from "passport-local";
import expressListEndpoints from "express-list-endpoints";
import { configurePassport } from "./config/passport.js";
import { isLoggedIn } from "./middleware/authMiddleware.js";
import { getEvents } from "./dao/event.js";
import { sessionConfig } from "./config/session.js";
import { corsOptions } from "./config/cors.js";

// init express
const app = new express();
const port = 3001;

app.use(express.json());
app.use(morgan("dev"));

configurePassport(passport);

app.use(session(sessionConfig));

app.use(passport.authenticate("session"));

app.use(cors(corsOptions));

app.get("/api/events", isLoggedIn, async (req, res) => {
  try {
    const events = await getEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api", async (req, res) => {
  await res.json(expressListEndpoints(app));
});

// activate the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
