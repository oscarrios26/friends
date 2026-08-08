import express from "express";
import db from "./db/connection.js";
import routes from "./routes/index.js";
import cors from "cors";
import logger from "morgan";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const allowedOrigins = [
  'https://netlify.app',
  'http://localhost:3000' 
];

app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  }
}));

// app.use(cors({origin: [
//     "https://my-friends-react-app.netlify.app", 
//     "http://localhost:3000"], 
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
//   credentials: true }))
app.use(logger("dev"));
app.use("/api", routes);

db.on("connected", () => {
  app.listen(PORT);
});
