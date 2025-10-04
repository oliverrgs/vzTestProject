import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { User, CreateUserRequest, UpdateUserRequest } from '../types/User';
import * as db from '../database/database';

export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await db.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const user = await db.getUserById(id);
    
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email }: CreateUserRequest = req.body;
    
    if (!name || !email) {
      res.status(400).json({ error: 'Name and email are required' });
      return;
    }
    
    const id = uuidv4();
    await db.createUser(id, name, email);
    
    const newUser: User = { id, name, email };
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, email }: UpdateUserRequest = req.body;
    
    const userExists = await db.userExists(id);
    if (!userExists) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    
    const currentUser = await db.getUserById(id);
    const updatedName = name || currentUser.name;
    const updatedEmail = email || currentUser.email;
    
    await db.updateUser(id, updatedName, updatedEmail);
    
    const updatedUser: User = { id, name: updatedName, email: updatedEmail };
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    const userExists = await db.userExists(id);
    if (!userExists) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    
    await db.deleteUser(id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
