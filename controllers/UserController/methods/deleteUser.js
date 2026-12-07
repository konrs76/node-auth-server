import pool from '../../../db.js';

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(Number(id))) {
      return res.status(400).json({ message: "Некорректный ID пользователя" });
    }

    const result = await pool.query(
      'DELETE FROM users WHERE id = $1 RETURNING id, username',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    res.status(200).json({ message: 'Пользователь удалён', user: result.rows[0] });
  } catch (e) {
    console.log('Ошибка при удалении:', e);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};