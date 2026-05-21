import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();
router.post('/', userController.createUser);
router.get('/', userController.allUser);
router.get('/:id', userController.singleUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);


export const userRouter = router;