import type { Request, Response } from "express";
import { userService } from "./user.service";


const createUser = async (req: Request, res: Response) => {
    try {
        const result = await userService.createUserIntoDb(req.body);
        console.log(result);

        res.status(201).json({
            success: true,
            message: "User Created successfully",
            data: result.rows[0]
        })
    }
    catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
            error: error
        })
    }
}
const allUser = async (req: Request, res: Response) => {
    try {
        const result = await userService.allUserIntoDb();
        if (result.rows.length === 0) {
            res.status(200).json({
                success: true,
                message: "No users found in the database",
                data: []
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "All users retrieved successfully",
            data: result.rows
        });
    }
    catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        })
    }
}
const singleUser = async (req: Request, res: Response) => {
    const { id } = req.params
    try {
        const result = await userService.singleUserIntoDb(id as string)
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "User not found"
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "User retrieved successfully",
            data: result.rows[0]
        });
    }
    catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        })
    }
}
const updateUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await userService.updateUserIntoDb(req.body, id as string)
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "User not found to update"
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "User update successfully",
            data: result.rows[0]
        })
    }
    catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
            error: error
        })
    }
}
const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await userService.userDeleteIntoDb(id as string)
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "User not found to delete"
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: result.rows[0]
        })
    }
    catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        })
    }
}

export const userController = {
    createUser,
    allUser,
    singleUser,
    updateUser,
    deleteUser
}