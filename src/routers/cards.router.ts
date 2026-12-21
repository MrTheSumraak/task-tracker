import express, { type Response, type Request } from 'express';
import type { TIdParams } from '../types/comon/index.js';
import type { TCard, TCreateCardRequest, TGetCardsResponse } from '../types/cards/index.js';

export const cardsRouter = express.Router();

cardsRouter.get('/', (req: Request<unknown, unknown, {}>, res: Response<TGetCardsResponse>) => {
    // TODO: Implement logic to get all cards
    // res.send({ message: 'Get all cards' });
});
cardsRouter.get('/:id', (req: Request<TIdParams, {}>, res: Response<TCard>) => {
    // TODO: Implement logic to get all cards
    // res.send({ message: 'Get all cards' });
});
cardsRouter.post('/', (req: Request<unknown, TCreateCardRequest>, res: Response<TCard>) => {
    // TODO: Implement logic to get all cards
    // res.send({ message: 'Get all cards' });
});
cardsRouter.put('/:id', (req: Request<TIdParams, TCard>, res: Response<TCard>) => {
    // TODO: Implement logic to get all cards
    // res.send({ message: 'Get all cards' });
});
cardsRouter.delete('/:id', (req: Request<TIdParams>, res: Response<void>) => {
    // TODO: Implement logic to get all cards
});