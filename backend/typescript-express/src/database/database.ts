import sqlite3 from 'sqlite3';
import { promisify } from 'util';

const db = new sqlite3.Database(':memory:');
const dbRun = promisify(db.run.bind(db));
const dbAll = promisify(db.all.bind(db));
const dbGet = promisify(db.get.bind(db));

export const initializeDatabase = async (): Promise<void> => {
  await dbRun(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE
    )
  `);
};

export const createUser = async (id: string, name: string, email: string): Promise<void> => {
  await dbRun('INSERT INTO users (id, name, email) VALUES (?, ?, ?)', [id, name, email]);
};

export const getAllUsers = async (): Promise<any[]> => {
  return await dbAll('SELECT * FROM users');
};

export const getUserById = async (id: string): Promise<any> => {
  return await dbGet('SELECT * FROM users WHERE id = ?', [id]);
};

export const updateUser = async (id: string, name: string, email: string): Promise<void> => {
  await dbRun('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]);
};

export const deleteUser = async (id: string): Promise<void> => {
  await dbRun('DELETE FROM users WHERE id = ?', [id]);
};

export const userExists = async (id: string): Promise<boolean> => {
  const user = await getUserById(id);
  return user !== undefined;
};
