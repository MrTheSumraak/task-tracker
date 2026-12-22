import type { TCard } from "../types/cards/card.js";
import { sqliteAll, sqliteGet, sqliteRun } from "./db-connection.js";

export const createCard = async (card: TCard) => {
    await sqliteRun(`INSERT INTO cards (id, text) VALUES (?, ?)`, [card.id, card.text]);
}

export const updateCard = async (card: TCard) => {
    await sqliteRun(`UPDATE cards SET text = ? WHERE id = ?`, [card.text, card.id]);
}
export const deleteCard = async (id: string) => {
    await sqliteRun(`DELETE FROM cards WHERE id = ?`, [id]);
}

export const getOneCard = async (id: string): Promise<TCard | null> => {
    const data = await sqliteGet(
        `SELECT * FROM cards WHERE id = ?;`, [id]
    )

    if (isCard(data)) {
        return data
    }

    return null
}

export const getManyCards = async (): Promise<TCard[]> => {
    const data = await sqliteAll(
        `
            SELECT * FROM cards
        `
    )

    if (!Array.isArray(data)) {
        console.error('ОТКАЗ, ДАННЫЕ НЕ ЯВЛЯЮТСЯ МАССИВОМ')
        throw new Error('ДАННЫЕ НЕ ЯВЛЯЮТСЯ МАССИВОМ')
    }

    return data.map((one) => {
        if (isCard(one)) {
            return one
        }

        return undefined
    }).filter((one) => one !== undefined)
}

const isCard = (data: unknown): data is TCard => {
    const card = data as TCard
    return Boolean(card && typeof card === 'object' && card.id && card.text)
}