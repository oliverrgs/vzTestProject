import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes';
import { initializeDatabase } from './database/database';

const app = express();
const port = process.env.PORT || 8083;

app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'TypeScript Express Backend is running!' });
});

const startServer = async () => {
  try {
    await initializeDatabase();
    app.listen(port, () => {
      console.log(`TypeScript Express server is running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

startServer();
