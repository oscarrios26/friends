import { Router } from "express";
import * as controllers from "../controllers/users.js";
import isLoggedIn from "../helpers/isLoggedIn.js";
// import isManager from "../helpers/isManager.js";
const router = Router();

router.post("/sign-up", controllers.signUp);
router.post("/sign-in", controllers.signIn);
router.get("/verify", controllers.verify);

// // bonus challenge
// router.post("/change-password", controllers.changePassword);

// // basic routes
router.get("/users", controllers.getUsers);
router.get("/users/:id", controllers.getUser);

// // generic nested routes
router.get("/users/:id/post", controllers.getUserPosts);
router.get("/users/:id/post/:postId", controllers.getUserPost);
router.post("/users/:id/post", controllers.createUserPost);
router.put("/users/:id/post/:postId", controllers.updateUserPost);
router.put("/users/:id", controllers.updateUser);
router.delete("/users/:id/post/:postId", controllers.deleteUserPost);

// // user bio routes
router.get("/users/:id/bio", controllers.getUserBio);
router.put("/users/:id", controllers.updateUserBio);

export default router;
