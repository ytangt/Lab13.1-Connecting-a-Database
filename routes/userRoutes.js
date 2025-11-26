// routes/userRoutes.js
const express = require('express');
const router = express.Router();

// GET /api/user
router.get('/', (req, res) => {
  res.json({ message: "User route works!" });
});

module.exports = router;