import { createApp } from './app.js';
import { createServer } from 'node:http';


function main() {
    const PORT = process.env.PORT ?? 8000
    try {
        const server = createServer(createApp());
        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        throw error;
    }
}

main();


