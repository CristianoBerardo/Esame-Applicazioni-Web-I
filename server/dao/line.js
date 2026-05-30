import { db } from "../connection/connection.js";

export const getLine = (lId) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM lines WHERE lId = ?";
    db.get(sql, [lId], (err, row) => {
      if (err) reject(err);
      else if (!row || row === undefined) resolve(false);
      else {
        const line = {
          lId: row.lId,
          name: row.name,
        };
        resolve(line);
      }
    });
  });
};

export const getAllLines = () => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM lines";
    db.all(sql, [], (err, rows) => {
      if (err) reject(err);
      else if (!rows || rows === undefined) resolve(false);
      else {
        const lines = rows.map((row) => ({
          lId: row.lId,
          name: row.name,
        }));
        resolve(lines);
      }
    });
  });
};
