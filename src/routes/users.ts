import { Router } from "express";
import { verifyUser } from "./helpers.js/isLoggedIn.js";
import * as controllers from "../controllers/users.js";

const router = Router();

router.post("/sign-up", controllers.signUp);
router.post("/sign-in", controllers.signIn);
router.post("/refresh", controllers.refreshTokens);
router.get("/verify", controllers.verify);
router.post('/logout', controllers.logout);
router.post("/email-link", controllers.createLink);
router.get("/auth-link/:userId/:token", controllers.authResetLink);
router.put("/reset-password/:userId", controllers.resetPassword);
router.get("/users", controllers.getUsers);
router.get("/users/:id", controllers.getUser);
router.get("/search/:first/:last/:id", controllers.getSearchUsers);
router.get("/search-bar/:first?/:last?", controllers.getSearchBar);
router.get("/friends-posts/:id", controllers.getFriendsPosts);
router.get("/suggestions/:id", controllers.getUserSuggestions);
router.get("/friends/:id", controllers.getUserFriends);
router.get("/friends/:id/:userId", controllers.getUserFriend);
router.put("/users/:id", verifyUser, controllers.updateBio);
router.put("/users/following/:id", controllers.updateFollowing);
router.put("/users/followed/:id", controllers.updateFollowed);
router.delete("/users/:id", verifyUser, controllers.deleteUser);
router.post("/error-logs", controllers.createErrorLog);

export default router;
