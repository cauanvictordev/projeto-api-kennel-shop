import { pool } from "../db/db.js";
import { validateAnimal } from "../services/animalServices.js";

// RF-Cadastro: Cria um novo usuário
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const query = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    await pool.query(query, [name, email, password]);
    res.status(201).json({ message: "Usuário cadastrado com sucesso!" });
  } catch (err) {
    res.status(400).json({ error: "E-mail já cadastrado ou erro no servidor." });
  }
};

// RF-Login: Verifica se o usuário existe e a senha está correta
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ? AND password = ?", [email, password]);
    
    if (rows.length === 0) {
      return res.status(401).json({ error: "E-mail ou senha incorretos." });
    }
    
    res.json({ message: "Login realizado com sucesso!", user: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 

export const getAllAnimals = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM animals");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createAnimal = async (req, res) => {
  try {
    validateAnimal(req.body);
    const { name, species, age, price } = req.body;

    // USANDO '?' PARA EVITAR HACKERS (SQL Injection)
    const query = "INSERT INTO animals (name, species, age, price) VALUES (?, ?, ?, ?)";
    
    // Passamos os valores em um array separado
    const [result] = await pool.query(query, [name, species, age, price]);
    
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteAnimal = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query("DELETE FROM animals WHERE id = ?", [id]);

    // VERIFICA SE ALGO FOI REALMENTE DELETADO
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Animal não encontrado" });
    }

    res.json({ message: "Animal deletado com sucesso!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



