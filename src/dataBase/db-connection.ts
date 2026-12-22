import sqlite3 from 'sqlite3';
import { SQLITE_DB_PATH } from '../config.js';

const db = new sqlite3.Database(SQLITE_DB_PATH, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        process.exit(1);
    }

    console.log('Connected to the SQLite database.');
})

export const sqliteRun = (sql: string, params?: unknown[]): Promise<unknown> => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, (err: unknown, data: unknown) => {
            if (err) return reject(err);
            resolve(data);
        })
    })
}
export const sqliteGet = (sql: string, params?: unknown[]): Promise<unknown> => {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err: unknown, data: unknown) => {
            if (err) return reject(err);
            resolve(data);
        })
    })
}
export const sqliteAll = (sql: string, params?: unknown[]): Promise<unknown> => {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err: unknown, data: unknown) => {
            if (err) return reject(err);
            resolve(data);
        })
    })
}