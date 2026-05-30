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

// init express
const app = new express();
const port = 3001;

app.use(express.json());
app.use(morgan("dev"));

configurePassport(passport);

app.use(
  session({
    secret: "Secret",
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(passport.authenticate("session"));

app.use(
  cors({
    origin: "http://localhost:5173", // dev environment
    optionsSuccessState: 200,
    exposedHeaders: ["WWW-Authenticate"],
    credentials: true,
  }),
);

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
