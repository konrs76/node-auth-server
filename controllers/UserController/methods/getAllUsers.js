import pool from '../../../db.js';

export const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query('SELECT id, username, email, created_at FROM users ORDER BY id ASC');
    res.status(200).json(result.rows);
  } catch (e) {
    console.log('Ошибка при получении пользователей:', e);
    res.status(500).json({ message: 'Ошибка сервера при чтении из БД' });
  }
};