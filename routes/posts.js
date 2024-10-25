import { Router } from "express";
import * as controllers from "../controllers/post.js";
import Post from "../models/post.js";
import { TOKEN_KEY } from "../config.js";
import jwt from "jsonwebtoken";

const router = Router();

router.get("/posts/user/:userId", controllers.getUserPosts);
router.get("/posts", controllers.getPosts);
router.get("/posts/:id", controllers.getPost);
router.get("/photos/:id", controllers.getPhotos);
router.post(
	"/posts",
	async function (req, res, next) {
		try {
			const token = req.headers.authorization.split(" ")[1];
			const user = jwt.verify(token, TOKEN_KEY);
			const userId = req.body.userId;
			if (user.id === userId) {
				next();
			} else {
				res.status(403).send("Unauthorized");
			}
		} catch (error) {
			res.status(403).send("Unauthorized");
		}
	},
	controllers.createPost
);

router.put(
	"/posts/:id",
	async function (req, res, next) {
		try {
			const token = req.headers.authorization.split(" ")[1];
			const user = jwt.verify(token, TOKEN_KEY);
			const post = await Post.find({ _id: `${req.params.id}` });
			if (post[0].userId === user.id) {
				next();
			} else {
				res.status(403).send("Unauthorized");
			}
		} catch (error) {
			res.status(403).send("Unauthorized");
		}
	},
	controllers.updatePost
);

router.delete(
	"/posts/:id",
	async function (req, res, next) {
		try {
			const token = req.headers.authorization.split(" ")[1];
			const user = jwt.verify(token, TOKEN_KEY);
			const post = await Post.find({ _id: `${req.params.id}` });
			if (post[0].userId === user.id) {
				next();
			} else {
				res.status(403).send("Unauthorized");
			}
		} catch (error) {
			res.status(403).send("Unauthorized");
		}
	},
	controllers.deletePost
);

router.get("/comments/:postId", controllers.getComments);
router.get("/comments/:id", controllers.getComment);
router.post("/comments", controllers.createComment);

export default router;
