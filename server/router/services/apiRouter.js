import { Router } from "express";
import expressListEndpoints from "express-list-endpoints";
import eventRouter from "../eventRouter.js";
import lineRouter from "../lineRouter.js";
import routeRouter from "../routeRouter.js";
import sessionRouter from "../sessionRouter.js";
import stationsRouter from "../stationsRouter.js";
import userRouter from "../userRouter.js";

const apiRouter = Router();

apiRouter.get("/", (req, res) => {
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

export default apiRouter;
