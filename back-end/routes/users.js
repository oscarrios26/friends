import { Router } from "express";
import * as controllers from "../controllers/users.js";
import isLoggedIn from "../helpers/isLoggedIn.js";
// import isManager from "../helpers/isManager.js";

const router = Router();

router.post("/sign-up", controllers.signUp);
router.post("/sign-in", controllers.signIn);
router.get("/verify", controllers.verify);

// router.post("/change-password", controllers.changePassword);
router.get("/users", controllers.getUsers);
router.get("/users/:id", controllers.getUser);
router.put("/users/:id", controllers.updateUser);
router.delete("/users/:id", controllers.deleteUser);

export default router;
