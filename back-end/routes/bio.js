import { Router } from "express";
import * as controllers from "../controllers/bio.js";

const router = Router();

router.get("/bio/user/:userId", controllers.getUserBio);
router.get("/bio/:id", controllers.getBio);
router.post("/bio", controllers.createBio);
router.put("/bio/:id", controllers.updateBio);
router.delete("/bio/:id", controllers.deleteBio);

export default router;
