const Expense = require('../models/Expense');
const User = require('../models/User');

// Top 3 days by total expenditure
exports.getTopExpenseDays = async (req, res) => {
  try {
    let matchStage = { user_id: req.user.id };
    
    // Admin can view stats for specific user
    if (req.user.role === 'admin' && req.query.user_id) {
      matchStage.user_id = req.query.user_id;
    }

    const topDays = await Expense.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          totalAmount: { $sum: "$amount" }
        }
      },
      { $sort: { totalAmount: -1 } },
      { $limit: 3 }
    ]);

    res.json(topDays);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Percentage change in expenditure (Month-over-Month)
exports.getMonthlyChange = async (req, res) => {
  try {
    let matchStage = { user_id: req.user.id };
    
    // Admin can view stats for specific user
    if (req.user.role === 'admin' && req.query.user_id) {
      matchStage.user_id = req.query.user_id;
    }

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    // Current month expenses
    const currentMonthExpenses = await Expense.aggregate([
      {
        $match: {
          ...matchStage,
          $expr: {
            $and: [
              { $eq: [{ $month: "$date" }, currentMonth + 1] },
              { $eq: [{ $year: "$date" }, currentYear] }
            ]
          }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    // Previous month expenses
    const previousMonthExpenses = await Expense.aggregate([
      {
        $match: {
          ...matchStage,
          $expr: {
            $and: [
              { $eq: [{ $month: "$date" }, previousMonth + 1] },
              { $eq: [{ $year: "$date" }, previousYear] }
            ]
          }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    const currentTotal = currentMonthExpenses[0]?.total || 0;
    const previousTotal = previousMonthExpenses[0]?.total || 0;

    let percentageChange = 0;
    if (previousTotal > 0) {
      percentageChange = ((currentTotal - previousTotal) / previousTotal) * 100;
    } else if (currentTotal > 0) {
      percentageChange = 100;
    }

    res.json({
      currentMonth: { month: currentMonth + 1, year: currentYear, total: currentTotal },
      previousMonth: { month: previousMonth + 1, year: previousYear, total: previousTotal },
      percentageChange: percentageChange.toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Predicted expenditure for next month
exports.getPredictedExpense = async (req, res) => {
  try {
    let matchStage = { user_id: req.user.id };
    
    // Admin can view stats for specific user
    if (req.user.role === 'admin' && req.query.user_id) {
      matchStage.user_id = req.query.user_id;
    }

    const currentDate = new Date();
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(currentDate.getMonth() - 3);

    const lastThreeMonthsExpenses = await Expense.aggregate([
      {
        $match: {
          ...matchStage,
          date: { $gte: threeMonthsAgo }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
          count: { $sum: 1 }
        }
      }
    ]);

    const total = lastThreeMonthsExpenses[0]?.total || 0;
    const count = lastThreeMonthsExpenses[0]?.count || 0;
    
    const average = count > 0 ? total / 3 : 0;

    res.json({ predictedExpense: average.toFixed(2) });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};