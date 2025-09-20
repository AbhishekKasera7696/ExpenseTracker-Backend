# Expense Tracker Backend

A robust Node.js Express backend for a comprehensive Expense Tracker application with JWT authentication, role-based access control, and advanced statistical analysis.

## Features

- **JWT Authentication**: Secure user registration, login, and logout
- **Role-Based Access Control**: Different permissions for users and admins
- **Expense Management**: Full CRUD operations for expenses
- **Statistical Analysis**: 
  - Top 3 spending days
  - Month-over-month expenditure comparison
  - Next month expense prediction
- **Admin Dashboard**: Complete oversight of all users and expenses
- **RESTful API**: Clean and consistent API design
- **Data Validation**: Comprehensive input validation and sanitization

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing

## Project Structure

backend/
├── config/
│ └── db.js
├── controllers/
│ ├── authController.js
│ ├── expenseController.js
│ └── statsController.js
├── middleware/
│ ├── auth.js
│ ├── admin.js
│ └── validation.js 
├── models/
│ ├── User.js
│ ├── Expense.js 
│ └── Category.js
├── routes/
│ ├── auth.js
│ ├── expenses.js 
│ └── stats.js 
├── .env # Environment variables
├── .gitignore 
├── package.json 
└── server.js 


# API Endpoints

# Authentication Routes
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

# Expense Routes
- `GET /api/expenses` - Get expenses (user-specific or all for admin)
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

# Statistics Routes
- `GET /api/stats/top-days` - Top 3 days with highest expenditure
- `GET /api/stats/monthly-change` - Month-over-month percentage change
- `GET /api/stats/predicted-expense` - Predicted expenditure for next month


#  Security Features
- JWT-based authentication with expiration
- Password hashing using bcryptjs
- Role-based authorization middleware
- Input validation and sanitization
- CORS configuration
- Environment variable protection

# start project
- npm start
