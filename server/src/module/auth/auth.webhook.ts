import {Webhook} from 'svix'
import type {Request, Response} from 'express'
import AuthService  from './auth.service.js'

const authService = new AuthService()

export async function handleClerkWebhook(req: Request, res: Response) {
    const payload = req.body.toString()
    const headers =  {
        'svix-id': req.headers['svix-id'] as string,
        'svix-timestamp': req.headers['svix-timestamp'] as string,
        'svix-signature': req.headers['svix-signature'] as string,
    }


    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET as string)

    let event: any

    try {
        event = wh.verify(payload, headers)
    } catch (error) {
        return res.status(400).json({ error: 'Invalid signature' })
    }

    if (event.type === 'user.created') {
        const newUser = await authService.createUser.bind(authService)(event.data)
        console.log(newUser)
    }

    return res.status(200).json({ received: true, event })
}