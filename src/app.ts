import express, { type Application, type Request, type Response } from "express";
import { profileRoute } from "./modules/profile/profile.route";
import { userRouter } from "./modules/user/user.route";

const app: Application = express()
// middleware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Express Server Created",
        data: {}
    })
})
app.use('/api/users', userRouter);
app.use('/api/profile', profileRoute)

export default app;