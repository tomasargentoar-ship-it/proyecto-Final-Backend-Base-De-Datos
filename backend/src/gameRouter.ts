import { Router } from "express";
import { postGame , postAllGames , getAllGames , putGame , deleteGame } from "./gameControllers.js";
import { registerUser , loginUser , userDelete } from "./userControllers.js";
import { authMiddleware } from "./authMiddleware.js"

const router = Router();

router.post("/game",authMiddleware,postGame);
router.post("/games",authMiddleware,postAllGames);
router.get("/games",authMiddleware,getAllGames);
router.put("/game/:id",authMiddleware,putGame);
router.delete("/game/:id",authMiddleware,deleteGame);
router.post("/register",registerUser);
router.post("/login",loginUser);
router.delete("/user/:id",authMiddleware,userDelete);


export default router;