import { Router } from "express";
import { signin, signup } from "../controller/auth.js";

export const authRoutes = Router();

authRoutes.post('/signup', signup)

authRoutes.post('/signin', signin)

