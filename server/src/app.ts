import express from 'express';
import type { Express } from 'express';
import 'dotenv/config'
import cors from 'cors'
import { clerkMiddleware } from '@clerk/express';
import connectDB from './common/config/db.js';
import authRoute from './module/auth/auth.routes.js';
export function createApp(): Express {
    const app = express();
    app.use('/api/auth', authRoute);
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(cors({ origin: true, credentials: true }));
    app.use(clerkMiddleware())

    connectDB()

    

    app.get('/', (req, res) => {
        res.send('Hello World!');
    });
    return app;
}