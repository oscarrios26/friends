import db from "./db/connection.js";
import routes from "./routes/index.js";

import User from "./models/user.js";
import express from "express";
import cors from "cors";
import logger from "morgan";
import favicon from "serve-favicon";
import chalk from "chalk";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "50mb" }));
app.use(cors());
app.use(logger("dev"));
// app.use(favicon("./client/public/favicon.ico"));

app.use("/api", routes);

db.on("connected", () => {
	console.clear();
	const userData = async () => {
		const found = await User.findById("64e3fc325848943e7f39483e");
		return found;
	};
	console.log(userData());

	console.log(chalk.blue("Connected to MongoDB!"));
	app.listen(PORT, () =>
		process.env.NODE_ENV === "production"
			? console.log(`Express server running in production on port ${PORT}\n\n`)
			: console.log(
					`Express server running in development on: http://localhost:${PORT}`
			  )
	);
});
