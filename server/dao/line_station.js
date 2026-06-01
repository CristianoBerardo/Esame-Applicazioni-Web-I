import { db } from "../connection/connection.js";

export const getStationsByLine = (lId) => {
  return new Promise((resolve, reject) => {
    const sql =
      "SELECT s.sId, s.name FROM line_stations ls JOIN stations s ON s.sId = ls.sId WHERE ls.lId = ? ORDER BY s.sId";
    db.all(sql, [lId], (err, rows) => {
      if (err) reject(err);
      else if (!rows || rows === undefined) resolve(false);
      else {
        const stations = rows.map((row) => ({
          sId: row.sId,
          name: row.name,
        }));
        resolve({
          lId: lId,
          stations: stations,
        });
      }
    });
  });
};

export const getAllLinesStations = () => {
  return new Promise((resolve, reject) => {
    const sql =
      "SELECT ls.lId, s.sId, s.name FROM line_stations ls JOIN stations s ON s.sId = ls.sId ORDER BY ls.lId, s.sId";
    db.all(sql, [], (err, rows) => {
      if (err) reject(err);
      else if (!rows || rows === undefined) resolve(false);
      else {
        const lineMap = new Map();
        rows.forEach((row) => {
          if (!lineMap.has(row.lId)) {
            lineMap.set(row.lId, { lId: row.lId, stations: [] });
          }
          lineMap.get(row.lId).stations.push({
            sId: row.sId,
            name: row.name,
          });
        });
        resolve(Array.from(lineMap.values()));
      }
    });
  });
};
