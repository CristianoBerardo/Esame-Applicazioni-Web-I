import { db } from "../connection/connection.js";

// ! MIGLIORAMENTO:  Puoi fare la randomStation proprio in SQL

export const getStation = (sId) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM stations WHERE sId = ?";
    db.get(sql, [sId], (err, row) => {
      if (err) reject(err);
      else if (!row || row === undefined) resolve(false);
      else {
        const station = {
          sId: row.sId,
          name: row.name,
        };
        resolve(station);
      }
    });
  });
};

// Passo un array di sId e mi ritorna tutte le stazioni corrispondenti al posto di chiamare X volte getStation(sId)
export const getStationsByIds = (sIds) => {
  return new Promise((resolve, reject) => {
    if (!sIds || sIds.length === 0) {
      resolve([]);
      return;
    }

    const sql = `SELECT * FROM stations WHERE sId IN (${sIds.map(() => "?").join(",")})`;
    db.all(sql, sIds, (err, rows) => {
      if (err) reject(err);
      else if (!rows || rows === undefined) resolve(false);
      else {
        const stations = rows.map((row) => ({
          sId: row.sId,
          name: row.name,
        }));
        resolve(stations);
      }
    });
  });
};

export const getStations = () => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM stations";
    db.all(sql, [], (err, rows) => {
      if (err) reject(err);
      else if (!rows || rows === undefined) resolve(false);
      else {
        const stations = rows.map((row) => ({
          sId: row.sId,
          name: row.name,
        }));
        resolve(stations);
      }
    });
  });
};
