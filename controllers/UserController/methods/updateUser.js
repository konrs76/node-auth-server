import pool from '../../../db.js';

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email } = req.body;

    if (isNaN(Number(id))) {
      return res.status(400).json({ message: 'Некорректный ID пользователя' });
    }
    if (!username || !email) {
      return res.status(400).json({ message: 'Поля username и email обязательны' });
    }

    const result = await pool.query(
      'UPDATE users SET username = $1, email = $2 WHERE id = $3 RETURNING id, username, email, created_at',
      [username, email, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    res.status(200).json(result.rows[0]);
  } catch (e) {
    if (e.code === '23505') {
      return res.status(409).json({ message: 'Такой username или email уже занят' });
    }
    console.log('Ошибка при обновлении:', e);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};