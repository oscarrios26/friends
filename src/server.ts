import express from "express";
import db from "./db/connection.js";
import routes from "./routes/index.js";
import cors from "cors";
import logger from "morgan";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors({
  origin: ['https://my-friends-react-app.netlify.app', 'http://localhost:3001', 'http://192.168.1.90:3001'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.options('*', cors());
app.use(express.json());
app.use(logger("dev"));
app.use("/api", routes);

// db.on("connected", () => {
//   app.listen(PORT);
// });

db.on("connected", () => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT} and accessible on your local network.`);
  });
});
