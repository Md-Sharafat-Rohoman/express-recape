import { Router } from "express";
import { userController } from "../user/user.controller";
import { profileController } from "./profile.controller";

const router = Router();
router.post('/', profileController.createProfile);


export const profileRoute = router;