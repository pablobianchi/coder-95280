import { Router } from "express";
import passport from "passport";
import { getEvents, createEvent, updateEvent, updateEventStatus } from "../controllers/event.controller.js";
import { authorizeRoles, authorizeEventOwnerOrAdmin } from "../middlewares/authorization.middleware.js";
const router = Router()

router.get('/', getEvents )


router.post('/', passport.authenticate('current', { session: false }) , authorizeRoles('admin','organizer')  , createEvent )
router.put('/:eventId', passport.authenticate('current', { session: false }) , authorizeEventOwnerOrAdmin  , updateEvent )
router.patch('/:eventId/:status', passport.authenticate('current', { session: false }) , authorizeEventOwnerOrAdmin  , updateEventStatus )

export default router