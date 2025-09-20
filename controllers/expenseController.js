const Expense = require('../models/Expense');
const { validationResult } = require('express-validator');

// Add expense
exports.addExpense = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { category, amount, date, description } = req.body;

    const expense = await Expense.create({
      user_id: req.user.id,
      category,
      amount,
      date,
      description
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update expense
exports.updateExpense = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { category, amount, date, description } = req.body;

    let expense = await Expense.findById(id);

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    // Check if user owns the expense or is admin
    if (expense.user_id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    expense = await Expense.findByIdAndUpdate(
      id,
      { category, amount, date, description },
      { new: true, runValidators: true }
    );

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete expense
exports.deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    const expense = await Expense.findById(id);

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    // Check if user owns the expense or is admin
    if (expense.user_id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Expense.findByIdAndDelete(id);

    res.json({ message: 'Expense removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get expenses
exports.getExpenses = async (req, res) => {
  try {
    let query = {};
    
    // If user is not admin, only show their expenses
    if (req.user.role !== 'admin') {
      query.user_id = req.user.id;
    } else if (req.query.user_id) {
      // Admin can filter by user_id
      query.user_id = req.query.user_id;
    }

    const expenses = await Expense.find(query).populate('user_id', 'name email').sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};