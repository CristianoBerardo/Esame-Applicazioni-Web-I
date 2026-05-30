import sqlite from "sqlite3";
import { databasePath } from "../config/database.js";

export const db = new sqlite.Database(databasePath, (err) => {
  if (err) {
    console.error("Error connecting to the database:", err.message);
  } else {
    console.log("Connected to the database.");
  }
});



