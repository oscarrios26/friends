import { Router } from "express";
import * as controllers from "../controllers/users.js";
import { verifyUser } from "./helpers.js/isLoggedIn.js";

const router = Router();

router.post("/sign-up", controllers.signUp);
router.post("/sign-in", controllers.signIn);
router.get("/verify", controllers.verify);
router.post("/email-link", controllers.createLink);
router.get("/auth-link/:userId/:token", controllers.authResetLink);
router.put("/reset-password/:userId", controllers.resetPassword);
router.get("/users", controllers.getUsers);
router.get("/users/:id", controllers.getUser);
router.get("/suggestions", controllers.getUserSuggestions);
router.get("/friends/:id", controllers.getUserFriends);
router.get("/friends/:id/:userId", controllers.getUserFriend);
router.put("/users/:id", verifyUser, controllers.updateBio);
router.put("/users/friends/:id", verifyUser, controllers.updateFriends);
router.delete("/users/:id", verifyUser, controllers.deleteUser);

export default router;
