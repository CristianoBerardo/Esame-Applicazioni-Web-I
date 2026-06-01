import { db } from "../connection/connection.js";
import { getStation } from "./station.js";

export const getRoute = (s1Id, s2Id) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM routes WHERE (s1Id = ? AND s2Id = ?)";
    db.get(sql, [s1Id, s2Id], async (err, row) => {
      if (err) reject(err);
      else if (!row || row === undefined) resolve(false);
      else {
        const s1 = await getStation(row.s1Id);
        const s2 = await getStation(row.s2Id);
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

export const getRoutes = () => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM routes";
    db.all(sql, [], (err, rows) => {
      if (err) reject(err);
      else if (!rows || rows === undefined) resolve(false);
      else {
        const routes = rows.map(async (row) => {
          const s1 = await getStation(row.s1Id);
          const s2 = await getStation(row.s2Id);
          return {
            rId: row.rId,
            s1: s1,
            s2: s2,
          };
        });
        Promise.all(routes)
          .then(resolve)
          .catch((err) => {
            reject(err);
          });
      }
    });
  });
};
