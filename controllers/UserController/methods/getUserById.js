import pool from '../db.js';

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(Number(id))) {
      return res.status(400).json({ messege: 'Некорректный ID пользователя' });
    }

    const result = await pool.query(
      'SELECT id, username, email, created_at FROM users WHERE id = $1',
      [id]
    );
    res.status(200).json(result.rows[0]);
  } catch (e) {
    console.log('Щшибка при поиске пользователя', e);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};