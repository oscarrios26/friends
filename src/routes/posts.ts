import { Router } from "express";
import { verifyUser } from "./helpers.js/isLoggedIn.js";
import * as controllers from "../controllers/post.js";
const router = Router();

router.get("/posts/user/:userId", controllers.getUserPosts);
router.get("/posts", controllers.getPosts);
router.get("/posts/:id", controllers.getPost);
router.get("/photos/:id", controllers.getPhotos);
router.post("/posts", controllers.createPost);
router.put("/posts/:id", verifyUser, controllers.updatePost);
router.post("/posts/likes/:id", verifyUser, controllers.toggleLike);
router.delete("/posts-delete/:id", verifyUser, controllers.deletePost);
router.get("/comments/:id", controllers.getComments);
router.post("/comments", verifyUser, controllers.createComment);

export default router;
