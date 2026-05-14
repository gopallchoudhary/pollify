import User from './auth.model.js';

interface IUser { 
    clerkId: string, 
    email: string, 
    firstName: string, 
    lastName: string, 
    avatar: string 
}

class AuthService {
    public async createUser(data: any) {
        const { id, email_addresses, first_name, last_name, image_url } = data
        // check existing user
        const existingUser = await User.findOne({ clerkId: id });
        if (existingUser) {
            throw new Error('User already exists');
        }
        
        const newUser = await User.create({
            clerkId: id,
            email: email_addresses[0].email_address,
            firstName: first_name,
            lastName: last_name,
            avatar: image_url,
        });
        return newUser;
    }
}


export default AuthService;