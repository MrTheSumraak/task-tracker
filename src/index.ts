import express from 'express';
import { PORT, ADMIN_PASSWORD, ADMIN_LOGIN } from './config.js';
import { cardsRouter } from './routers/cards.router.js';
import { createTables } from './dataBase/create-tables.js';
import expressBasicAuth from 'express-basic-auth';


const run = async () => {
    await createTables();

    const server = express();
    server.use(expressBasicAuth({
        users: { [ADMIN_PASSWORD]: ADMIN_LOGIN },
        challenge: true
    }))
    server.use(express.json());
    
    server.get('/api/health', (req, res) => {
        res.send({ status: '200', timestamp: new Date().toISOString() })
    });

    server.use('/api/cards', cardsRouter);

    server.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
}

run().catch((err) => {
    console.error('Error starting the server:', err);
})