import mongoose from "mongoose";
import chalk from "chalk";
import { MONGODB_URI } from "../config.js";

mongoose.set("returnOriginal", false);

mongoose
	.connect(MONGODB_URI)
	.catch((error) =>
		console.error("Error connecting to MongoDB: ", error.message)
	);

mongoose.connection.on("disconnected", () =>
	console.log(chalk.bold(`Disconnected from MongoDB!`))
);

mongoose.connection.on("error", (error) =>
	console.error(chalk.red(`MongoDB connection error: ${error}`))
);

export default mongoose.connection;
