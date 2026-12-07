import bcrypt from 'bcryptjs';
import pool from '../../../db.js';

export const createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Поля username, email и password обязательны' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `
      INSERT INTO users (username, email, password) 
      VALUES ($1, $2, $3) 
      RETURNING id, username, email, created_at
    `;

    const values = [username, email, hashedPassword];
 
    const result = await pool.query(query, values);

    res.status(201).json(result.rows[0]);
  } catch (e) {

    if (e.code === '23505') {
      return res.status(409).json({ message: 'Пользователь с таким email или именем уже существует' });
    }
    console.log('Ошибка при создании пользователя:', e);
    res.status(500).json({ message: 'Ошибка сервера при записи в БД' });
  }
};