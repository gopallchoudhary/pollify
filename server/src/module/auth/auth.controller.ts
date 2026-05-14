import AuthService from './auth.service.js';
import type {Request, Response} from 'express';
const authService = new AuthService();

export default class AuthController {
    public async createUser(req: Request, res: Response) {
        const user = req.body;
        const newUser = await authService.createUser.bind(authService)(user);
        res.status(200).json({
            message: 'User created successfully',
            user: newUser,
        });
    }
}