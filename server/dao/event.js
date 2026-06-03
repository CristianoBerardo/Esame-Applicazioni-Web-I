import { db } from "../connection/connection.js";

// export const getNumerOfEvents = () => {
//   return new Promise((resolve, reject) => {
//     const sql = "SELECT COUNT(*) AS count FROM events";
//     db.get(sql, [], (err, row) => {
//       if (err) reject(err);
//       else if (!row || row === undefined) resolve(false);
//       else
//         resolve({
//           first_id_event: 1,
//           last_id_event: row.count,
//         });
//     });
//   });
// };

// ! MIGLIORAMENTO: Come in route puoi migliorare utilizzando SQL il random

export const getEvent = (eId) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM events WHERE eId = ?";
    db.get(sql, [eId], (err, row) => {
      if (err) reject(err);
      else if (!row || row === undefined) resolve(false);
      else {
        const event = {
          eId: row.eId,
          description: row.description,
          effect: row.effect,
        };
        resolve(event);
      }
    });
  });
};

export const getEvents = () => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM events";
    db.all(sql, [], (err, rows) => {
      if (err) reject(err);
      else if (!rows || rows === undefined) resolve(false);
      else {
        const events = rows.map((row) => ({
          eId: row.eId,
          description: row.description,
          effect: row.effect,
        }));
        resolve(events);
      }
    });
  });
};
