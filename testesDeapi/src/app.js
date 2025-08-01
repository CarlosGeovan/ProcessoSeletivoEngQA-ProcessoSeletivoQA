const express = require('express');
const app = express();

app.use(express.json());  // Middleware para parsear o corpo das requisições

// Mock de usuários
let users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

// Rota GET /users
app.get('/users', (req, res) => {
    res.status(200).json(users);  // Retorna a lista de usuários com status 200
});

// Rota POST /users com validação de campo obrigatório (name)
app.post('/users', (req, res) => {
    const { name, email } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'Campo nome é obrigatório' });  // Valida o campo nome
    }

    const newUser = { id: users.length + 1, name, email };
    users.push(newUser);

    res.status(201).json(newUser);  // Retorna o novo usuário criado com status 201
});

// Rota que simula um erro no servidor
app.get('/server-error', (req, res) => {
    throw new Error('Simulando erro no servidor');  // Força um erro
});

// Middleware para capturar erros não tratados e responder com status 500
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Erro interno no servidor' });
});

module.exports = app;