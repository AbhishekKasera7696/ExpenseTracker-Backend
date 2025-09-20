const express = require('express');
const {
  getTopExpenseDays,
  getMonthlyChange,
  getPredictedExpense
} = require('../controllers/statsController');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(auth);

// Routes
router.get('/top-days', getTopExpenseDays);
router.get('/monthly-change', getMonthlyChange);
router.get('/predicted-expense', getPredictedExpense);

module.exports = router;