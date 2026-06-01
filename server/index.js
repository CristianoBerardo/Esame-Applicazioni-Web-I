// imports
import cors from "cors";
import express from "express";
import expressListEndpoints from "express-list-endpoints";
import session from "express-session";
import morgan from "morgan";
import passport from "passport";
import { corsOptions } from "./config/cors.js";
import { configurePassport } from "./config/passport.js";
import { sessionConfig } from "./config/session.js";
import { isLoggedIn } from "./middleware/authMiddleware.js";
import eventRouter from "./router/eventRouter.js";
import lineRouter from "./router/lineRouter.js";
import routeRouter from "./router/routeRouter.js";
import sessionRouter from "./router/sessionRouter.js";
import stationsRouter from "./router/stationsRouter.js";
import userRouter from "./router/userRouter.js";

// init express
const app = new express();
const port = 3001;

app.use(express.json());

app.use(morgan("dev"));

configurePassport(passport);
app.use(session(sessionConfig));
app.use(passport.authenticate("session"));

app.use(cors(corsOptions));

app.use("/api/v1/sessions", sessionRouter);
app.use("/api/v1/events", isLoggedIn, eventRouter);
app.use("/api/v1/users", isLoggedIn, userRouter);
app.use("/api/v1/routes", isLoggedIn, routeRouter);
app.use("/api/v1/stations", isLoggedIn, stationsRouter);
app.use("/api/v1/lines", isLoggedIn, lineRouter);

app.get("/api", (req, res) => {
  const list = [
    ...expressListEndpoints(sessionRouter).map((e) => ({
      ...e,
      path: `/api/v1/sessions${e.path}`,
    })),
    ...expressListEndpoints(eventRouter).map((e) => ({
      ...e,
      path: `/api/v1/events${e.path}`,
    })),
    ...expressListEndpoints(userRouter).map((e) => ({
      ...e,
      path: `/api/v1/users${e.path}`,
    })),
    ...expressListEndpoints(routeRouter).map((e) => ({
      ...e,
      path: `/api/v1/routes${e.path}`,
    })),
    ...expressListEndpoints(stationsRouter).map((e) => ({
      ...e,
      path: `/api/v1/stations${e.path}`,
    })),
    ...expressListEndpoints(lineRouter).map((e) => ({
      ...e,
      path: `/api/v1/lines${e.path}`,
    })),
  ];

  res.json(list);
});

// activate the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
