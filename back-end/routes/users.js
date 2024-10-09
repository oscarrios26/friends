import { Router } from "express";
import * as controllers from "../controllers/users.js";
import { TOKEN_KEY } from "../config.js";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/sign-up", controllers.signUp);
router.post("/sign-in", controllers.signIn);
router.get("/verify", controllers.verify);
// router.post("/change-password", controllers.changePassword);
router.get("/users", controllers.getUsers);
router.get("/users/:id", controllers.getUser);
router.put(
	"/users/:id",
	function (req, res, next) {
		try {
			const token = req.headers.authorization.split(" ")[1];
			const user = jwt.verify(token, TOKEN_KEY);
			if (user.id === req.params.id) {
				next();
			}
		} catch (error) {
			res.status(403).send("Unauthorized");
		}
	},
	controllers.updateUser
);

router.delete(
	"/users/:id",
	function (req, res, next) {
		try {
			const token = req.headers.authorization.split(" ")[1];
			const user = jwt.verify(token, TOKEN_KEY);
			if (user.id === req.params.id) {
				next();
			}
		} catch (error) {
			res.status(403).send("Unauthorized");
		}
	},
	controllers.deleteUser
);

export default router;
