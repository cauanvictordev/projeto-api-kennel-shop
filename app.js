import express from 'express';
import { createUser } from './services/userService.js'; // Verifique o .js aqui!

const app = express();
// ... resto do código
app.use(express.json());

// Rota de Cadastro (RF-Cadastro)
app.post('/users', (req, res) => {
  try {
    const user = createUser(req.body); // Aqui ele pode disparar o erro do nome ou idade
    res.status(201).json(user);
  } catch (error) {
    // Aqui o try/catch pega o erro e manda o 400 que o professor pediu
    res.status(400).json({ error: error.message });
  }
});

export default app;
