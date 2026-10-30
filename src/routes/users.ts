import { Router } from "express";
import { verifyUser } from "./helpers.js/isLoggedIn.js";
import * as controllers from "../controllers/users.js";

const router = Router();

router.post("/sign-up", controllers.signUp);
router.post("/sign-in", controllers.signIn);
router.post("/refresh", verifyUser, controllers.refreshTokens);
router.get("/verify", verifyUser, controllers.verify);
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
router.put("/users/following/:id", verifyUser, controllers.updateFollowing);
router.delete("/users/:id", verifyUser, controllers.deleteUser);

export default router;
