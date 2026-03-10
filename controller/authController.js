import { pool } from '../db/db.js';

// Nome exato que o app.js está pedindo: loginUser
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const [rows] = await pool.query(
            'SELECT * FROM users WHERE email = ? AND password = ?', 
            [email, password]
        );

        if (rows.length > 0) {
            res.json(rows[0]);
        } else {
            res.status(401).json({ message: "Credenciais inválidas" });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Nome exato que o app.js está pedindo: registerUser
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        await pool.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)', 
            [name, email, password]
        );
        res.status(201).json({ message: "Usuário criado com sucesso!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
