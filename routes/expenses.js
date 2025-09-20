const express = require('express');
const { body } = require('express-validator');
const {
  addExpense,
  updateExpense,
  deleteExpense,
  getExpenses
} = require('../controllers/expenseController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

// Validation rules
const expenseValidation = [
  body('category', 'Category is required').not().isEmpty(),
  body('amount', 'Amount must be a positive number').isFloat({ min: 0 }),
  body('date', 'Date is required').isISO8601()
];

// All routes are protected
router.use(auth);

// Routes
router.post('/', expenseValidation, addExpense);
router.put('/:id', expenseValidation, updateExpense);
router.delete('/:id', deleteExpense);
router.get('/', getExpenses);

module.exports = router;