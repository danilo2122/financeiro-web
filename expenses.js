// routes/expenses.js
const express = require('express');
const db = require('../models/db');
const router = express.Router();
router.post('/add', (req, res) => {
  const { description, amount, due_date } = req.body;
  
  // Proteção para evitar erro de "undefined"
  if (!req.session.user) {
    return res.redirect('/login.html');
  }

  const userId = req.session.user.id;
  // ... resto do seu código
}); 
module.exports = router;
