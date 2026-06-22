import { Router } from "express";
import * as controllers from "../controllers/post.js";
import { verifyPost, verifyPut } from "./helpers.js/isLoggedIn.js";
const router = Router();
router.get("/posts/user/:userId", controllers.getUserPosts);
router.get("/posts", controllers.getPosts);
router.get("/posts/:id", controllers.getPost);
router.get("/photos/:id", controllers.getPhotos);
router.post("/posts", verifyPost, controllers.createPost);
router.put("/posts/:id", verifyPut, controllers.updatePost);
router.put("/posts/likes/:id", controllers.updateLikes);
router.delete("/posts/:id", verifyPut, controllers.deletePost);
router.get("/posts/comments/:postId", controllers.getComments);
router.get("/comments/:id", controllers.getComment);
router.post("/comments", controllers.createComment);
export default router;
//# sourceMappingURL=posts.js.map