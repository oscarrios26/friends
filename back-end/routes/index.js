import { Router } from "express";
import usersRoutes from "./users.js";
import postRoutes from "./posts.js";
import bioRoutes from "./bio.js";

const router = Router();

router.get("/", (req, res) => res.send("This is the api root!"));

router.use("/", usersRoutes);
router.use("/", postRoutes);
router.use("/", bioRoutes);

export default router;
