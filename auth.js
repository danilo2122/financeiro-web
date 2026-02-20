const express = require('express');
const router = express.Router();
const db = require('../models/db'); // Verifique se o caminho do seu banco está correto

router.post('/register', (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: "Todos os campos são obrigatórios!" });
    }

    const sql = `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`;
    
    db.run(sql, [name, email, password], function(err) {
        if (err) {
            console.error("Erro ao salvar no banco:", err.message);
            return res.status(500).json({ error: "E-mail já cadastrado ou erro no servidor." });
        }
        // Retorna JSON de sucesso
        return res.status(201).json({ success: true, message: "Usuário criado!" });
    });
});

// Rota de Login (ajustada para JSON)
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    db.get(`SELECT * FROM users WHERE email = ? AND password = ?`, [email, password], (err, user) => {
        if (err || !user) {
            return res.status(401).json({ error: "Credenciais inválidas." });
        }
        req.session.user = { id: user.id, name: user.name };
        return res.json({ success: true });
    });
});

module.exports = router;