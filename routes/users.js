const express = require('express');
const router = express.Router();

// Example routes to demonstrate Router usage for the exercise
router.get('/', (req, res) => {
  res.json({ message: 'User router root is alive' });
});

router.get('/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `Fetched user with id ${id}` });
});

module.exports = router;
