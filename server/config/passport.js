import LocalStrategy from "passport-local";
import { getUser } from "../dao/user.js";

export const configurePassport = (passport) => {
  passport.use(
    new LocalStrategy(async function verify(mail, password, cb) {
      const student = await getUser(mail, password);
      if (!student) return cb(null, false, "Incorrect username or password.");
      return cb(null, student);
    }),
  );

  passport.serializeUser(function (student, cb) {
    cb(null, student);
  });

  passport.deserializeUser(function (student, cb) {
    return cb(null, student);
  });
};
