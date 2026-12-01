import 'dotenv/config';
import express from 'express';
import pool from './db.js';
import userRoutes from './routes/userRoutes.js';

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.use('/users',userRoutes);

async function startApp() {
  try {
    const client = await pool.connect();
    console.log('Успешное подключение к PostgreSQL');

    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Таблица users готова к работе');
    client.release();

    app.listen(PORT, () => console.log('Server started on port ' + PORT));
  } catch (e) {
    console.log('Ошибка запуска:', e);
  }
}

startApp();