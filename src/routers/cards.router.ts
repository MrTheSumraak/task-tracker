import express, { type Response, type Request } from 'express';
import type { TIdParams } from '../types/comon/index.js';
import type { TCard, TCreateCardRequest, TGetCardsResponse } from '../types/cards/index.js';
import { createCard, deleteCard, getManyCards, getOneCard, updateCard } from '../dataBase/cards-repository.js';
import { randomUUIDv7 } from 'node:crypto';

export const cardsRouter = express.Router();

cardsRouter.get('/', async (req: Request<unknown, unknown, {}>, res: Response<TGetCardsResponse>) => {
    // TODO: Implement logic to get all cards
    const cards = await getManyCards()
    res.send(cards)
});
cardsRouter.get('/:id', async (req: Request<TIdParams, {}>, res: Response<TCard | string>) => {
    // TODO: Implement logic to get all cards
    const card = await getOneCard(req.params.id)

    if (!card) {
        res.sendStatus(404).send('Card is not defined')
        return
    }
    res.send(card)
});
cardsRouter.post('/', async (req: Request<{}, TCard, TCreateCardRequest>, res: Response<TCard | { error: string }>) => {
    // TODO: Implement logic to get all cards
    const text = req.body.text
    const card: TCard = {
        id: randomUUIDv7(),
        text
    }

    if (typeof text !== 'string' || !text.trim()) {
        res.status(400).json({ error: 'Поле text обязательно' });
        return
    }
    await createCard(card)

    res.send(card)
});
cardsRouter.put('/:id', async (req: Request<TIdParams, TCard, TCreateCardRequest>, res: Response<TCard>) => {
    // TODO: Implement logic to get all cards
    const idCard = req.params.id
    const card = {
        id: idCard,
        text: req.body.text
    }
    await updateCard(card)
    res.send(card)

});
cardsRouter.delete('/:id', async (req: Request<TIdParams>, res: Response<void>) => {
    await deleteCard(req.params.id)
    res.sendStatus(204)
});