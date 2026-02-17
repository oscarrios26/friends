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
router.get("/search/:first/:last/", controllers.getSearchUsers);
router.get("/search-bar/:first/:last/", controllers.getSearchBar);
router.get("/friends-posts/:id", controllers.getFriendsPosts);
router.get("/suggestions", controllers.getUserSuggestions);
router.get("/friends/:id", controllers.getUserFriends);
router.get("/friends/:id/:userId", controllers.getUserFriend);
router.put("/users/:id", verifyUser, controllers.updateBio);
router.put("/users/following/:id", controllers.updateFollowing);
router.put("/users/followed/:id", controllers.updateFollowed);
router.delete("/users/:id", verifyUser, controllers.deleteUser);
router.post("/error-logs", controllers.createErrorLog);
router.post("/mongodb-error-logs", controllers.mongodbErrorLog);

export default router;
