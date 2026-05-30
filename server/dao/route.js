import db from "../connection/connection.js";
import { getStation } from "./station.js";

export const getRoute = (s1Id, s2Id) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM routes WHERE (s1Id = ? AND s2Id = ?)";
    db.get(sql, [s1Id, s2Id], (err, row) => {
      if (err) reject(err);
      else if (!row || row === undefined) resolve(false);
      else {
        const s1 = getStation(row.s1Id).json();
        const s2 = getStation(row.s2Id).json();
        const route = {
          rId: row.rId,
          s1: s1,
          s2: s2,
        };
        resolve(route);
      }
    });
  });
};

export const getAllRoutes = () => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM routes";
    db.all(sql, [], (err, rows) => {
      if (err) reject(err);
      else if (!rows || rows === undefined) resolve(false);
      else {
        const routes = rows.map((row) => {
          const s1 = getStation(row.s1Id).json();
          const s2 = getStation(row.s2Id).json();
          return {
            rId: row.rId,
            s1: s1,
            s2: s2,
          };
        });
        resolve(routes);
      }
    });
  });
};
