import bcrypt from "bcrypt";
import { pool } from "../../db";
import type { IUser } from "./user.interface";

const createUserIntoDb = async (payLoad: IUser) => {
    const { name, email, password, age } = payLoad;
    const hashPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(`
        INSERT INTO users(name,email,password,age) VALUES($1,$2,$3,$4) RETURNING *
        `, [name, email, hashPassword, age])
    delete result.rows[0].password;
    return result;

}
const allUserIntoDb = async () => {
    const result = await pool.query(`
        SELECT id, name, email, is_active, age, created_at, updated_at FROM users
        `,)

    return result;
}
const singleUserIntoDb = async (id: string) => {
    const result = await pool.query(`
        SELECT id, name, email, is_active, age, created_at, updated_at FROM users WHERE id=$1
        `, [id])
    return result
}
const updateUserIntoDb = async (payLoad: IUser, id: string) => {

    let { name, email, password, age } = payLoad
    if (password) {
        password = await bcrypt.hash(password, 10)
    }
    const result = await pool.query(`
        UPDATE users SET 
        name=COALESCE($1,name),
        email=COALESCE($2,email),
        password=COALESCE($3,password),
        age=COALESCE($4,age)
        
        WHERE id=$5 
        RETURNING *
        `, [name, email, password, age, id])
    if (result.rows.length > 0) {
        delete result.rows[0].password;
    }
    return result
}
const userDeleteIntoDb = async (id: string) => {
    const result = await pool.query(`
        DELETE FROM users WHERE id=$1 RETURNING *
        `, [id])
    if (result.rows.length > 0) {
        delete result.rows[0].password;
    }
    return result;
}

export const userService = {
    createUserIntoDb,
    allUserIntoDb,
    singleUserIntoDb,
    updateUserIntoDb,
    userDeleteIntoDb
}