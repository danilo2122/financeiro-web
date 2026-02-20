const express = require('express');
const session = require('express-session');
const path = require('path');
const cors = require('cors'); // Adicione isso: npm install cors

const app = express();

// 1. Configurações Iniciais
app.use(cors()); // Permite que o front se conecte ao back sem bloqueios
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// 2. Pasta Pública (Certifique-se que seus HTMLs estão dentro de uma pasta chamada 'public')
app.use(express.static(path.join(__dirname, 'public')));

// 3. Configuração de Sessão
app.use(session({ 
    secret: 'finance-secret', 
    resave: false, 
    saveUninitialized: true,
    cookie: { secure: false } 
}));

// 4. Importação das Rotas
const authRoutes = require('./routes/auth.js');
const expensesRoutes = require('./routes/expenses.js');
const plansRoutes = require('./routes/plans.js');

// 5. Uso das Rotas
app.use('/auth', authRoutes);
app.use('/expenses', expensesRoutes);
app.use('/plans', plansRoutes);

// Rota de checagem de usuário
app.get('/api/user-info', (req, res) => {
    if (req.session && req.session.user) {
        res.json({ name: req.session.user.name });
    } else {
        res.status(401).json({ error: "Não logado" });
    }
});

// 6. Inicialização
const PORT = 3000;
app.listen(PORT, () => {
    console.log("------------------------------------------");
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log("------------------------------------------");
});