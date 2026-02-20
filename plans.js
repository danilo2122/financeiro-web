// routes/plans.js
const express = require('express');
const db = require('../models/db');
const router = express.Router();

router.post('/add', (req, res) => {
  const { goal, target_amount, deadline } = req.body;
  const userId = req.session.user.id;
  db.run(`INSERT INTO plans (user_id, goal, target_amount, deadline) VALUES (?, ?, ?, ?)`,
    [userId, goal, target_amount, deadline], (err) => {
      if (err) return res.send("Erro ao adicionar plano");
      res.redirect('/index.html');
    });
});

module.exports = router;
