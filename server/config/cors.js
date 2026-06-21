export const corsOptions = {
  origin: "http://localhost:5173", // dev environment
  optionsSuccessState: 200,
  exposedHeaders: ["WWW-Authenticate"],
  credentials: true,
};