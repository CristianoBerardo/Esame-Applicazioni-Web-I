import crypto from "crypto";
import { db } from "../connection/connection.js";

export const getUser = (email, password) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM users WHERE email = ?";
    db.get(sql, [email], (err, row) => {
      if (err) reject(err);
      else if (!row || row === undefined) resolve(false);
      else {
        const user = {
          uId: row.uId,
          nickname: row.nickname,
          // email: row.email,
          score: row.score,
        };
        crypto.scrypt(password, row.salt, 16, function (err, hashedPassword) {
          if (err) reject(err);
          if (
            !crypto.timingSafeEqual(
              Buffer.from(row.password, "hex"),
              hashedPassword,
            )
          )
            resolve(false);
          else resolve(user);
        });
      }
    });
  });
};

export const addScore = (uId, score) => {
  return new Promise((resolve, reject) => {
    // const sql = "UPDATE users SET score = score + ? WHERE uId = ?";
    const sql = "UPDATE users SET score = ? WHERE uId = ?";

    db.run(sql, [score, uId], function (err, row) {
      if (err) reject(err);
      else resolve(this.changes);
    });
  });
};

export const getScore = (uId) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT score from users WHERE uId = ?";
    db.get(sql, [uId], (err, row) => {
      if (err) reject(err);
      else if (!row || row === undefined) resolve(false);
      else resolve( row.score );
    });
  });
};

export const getRank = () => { 
  return new Promise((resolve, reject) => {
    const sql = "SELECT uId, nickname, score FROM users ORDER BY score DESC";
    db.all(sql, [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}
