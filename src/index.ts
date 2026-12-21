import express from 'express';
import { PORT } from './config.js';
import { cardsRouter } from './routers/cards.router.js';

const server = express();
server.use(express.json());

server.get('/api/health', (req, res) => {
    res.send({ status: '200', timestamp: new Date().toISOString() })
});

server.use('/api/cards', cardsRouter);

// server.get('/api/cards', (req, res) => {
// });
// server.get('/api/cards/:id', (req, res) => {
// });
// server.post('/api/cards', (req, res) => {
// });
// server.put('/api/cards/:id', (req, res) => {
// });
// server.delete('/api/cards/:id', (req, res) => {
// });

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})