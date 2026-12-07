import pool from '../../../db.js';

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(Number(id))) {
      return res.status(400).json({ message: 'Некорректный ID пользователя' });
    }

    const result = await pool.query(
      'SELECT id, username, email, created_at FROM users WHERE id = $1',
      [id]
    );
    if (result.rows.length === 0) {
  return res.status(404).json({ message: 'Пользователь не найден' }); 
}

    res.status(200).json(result.rows[0]);
  } catch (e) {
    console.log('Щшибка при поиске пользователя', e);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};