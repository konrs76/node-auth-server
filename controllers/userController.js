import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../db.js';

export const createUser = async (req,res)=>{
     try {
    const { username, email, password } = req.body;

    
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Поля username, email и password обязательны' });
    }

    const hashedPassword = await bcrypt.hash(password,10);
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
export const getAllUsers = async (req,res)=>{
     try {
    const result = await pool.query('SELECT id, username, email, created_at FROM users ORDER BY id ASC');
    res.status(200).json(result.rows);
  } catch (e) {
    console.log('Ошибка при получении пользователей:', e);
    res.status(500).json({ message: 'Ошибка сервера при чтении из БД' });
  }
};
export const getUserById = async (req,res) =>{
    try{
        const{id}=req.params;
        if(isNaN(Number(id))) {
            return res.status(400).json({messege:'Некорректный ID пользователя'});
        }

        const result = await pool.query(
            'SELECT id, username, email, created_at FROM users WHERE id = $1',
            [id]
        );
        res.status(200).json(result.rows[0]);
    }   catch(e) {
        console.log('Щшибка при поиске пользователя',e);
        res.status(500).json({message:'Ошибка сервера'});
    }
};

export const updateUser = async (req,res)=>{
    try{
        const {id}=req.params;
        const{username,email}=req.body;

        if(isNaN(Number(id))) {
            return res.status(400).json({message:'Некорректный ID пользователя'});
        }
        if(!username||!email) {
            return res.status(400).json({message:'Поля username и email обязательны'});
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

export const deleteUser = async (req,res)=>{
    try{
        const {id} = req.params;
        if (isNaN(Number(id))) {
            return res.status(400).json({message: "Некорректный ID пользователя"});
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

export const loginUser = async (req, res) => {
  try{
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({message: 'Email и пароль обязательны'});
    }
    const result = await pool.query('Select * FROM users WHERE email = $1', [email]);
    if(result.rows.length === 0) {
      return res.status(401).json({message: 'Неверный email или пароль'});
    }
    const user = result.rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({message: 'Неверный email или пароль'});
    }
    const token = jwt.sign(
      {id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h'}
    );
    res.status(200).json({
      message: 'Успешный вход',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (e) {
    console.log('Ошибка при входе:', e);
    res.status(500).json({message: 'Ошибка сервера'});
  }
};