import { Router } from "express";
import passport from "passport";
import { getCategories} from "../controllers/category.controller.js";

const router = Router()

router.get('/', getCategories )


export default router