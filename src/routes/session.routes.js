import { Router } from "express";
import passport from "passport";
import { registerResponse, loginResponse, current, logout } from "../controllers/session.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
const router = Router()

router.post('/register', passport.authenticate('register', { session: false }), registerResponse)
router.post('/login', passport.authenticate('login', { session: false }), loginResponse)
router.get('/current', passport.authenticate('current', { session: false }) , current)
router.post('/logout', logout)

export default router