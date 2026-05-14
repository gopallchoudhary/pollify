import { Router } from 'express';
import AuthController from './auth.controller.js';
import express from 'express';
import { handleClerkWebhook } from './auth.webhook.js';
const router: Router = Router();





router.post('/webhook/clerk', express.raw({ type: 'application/json' }), handleClerkWebhook)



export default router;