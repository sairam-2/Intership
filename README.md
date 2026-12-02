# Student Expense Tracker

A responsive student-friendly expense tracking dashboard built with the same technology stack and simple project structure as the supplied Smart Habit Tracker reference.

## Problem statement

Students often find it difficult to monitor daily spending, manage monthly budgets, and understand where their money goes. This project provides a simple web application to record expenses, categorize transactions, set a monthly budget, and view spending insights.

## Features

1. **Add Expense:** record an expense name, amount, category, and date.
2. **Transaction History:** view saved transactions, search by name/category, filter by category, and delete an expense.
3. **Monthly Budget:** set or update a monthly spending limit and view the remaining budget.
4. **Spending Insights:** see how spending is divided across Food, Travel, Education, Shopping, Entertainment, and Other.
5. **Local Data Storage:** expenses and budget are saved in browser localStorage and remain available on the same browser/device.

## Technology

- HTML5: page structure, forms, dashboard and transaction table
- CSS3: responsive layout, styling, colors and dialog design
- JavaScript: expense management, calculations, filtering and chart rendering
- Browser localStorage: stores expenses and monthly budget on this device
- Python 3: optional local server only; Python is not the application's main language

## Run using VS Code

1. Extract `student-expense-tracker.zip`.
2. Open the `student-expense-tracker` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.

## Run using Mac Terminal

Open Terminal and move into the extracted project folder. For example:

```bash
cd ~/Downloads/student-expense-tracker
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Stop the server with `Control + C`.

## Project structure

```text
student-expense-tracker/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── docs/
│   └── architecture.md
└── README.md
```

## Notes and limitations

- Data is stored in this browser's localStorage; it does not sync across devices.
- Clearing browser site data can erase saved expenses and budget.
- This is a front-end learning project, not a banking application.
- It does not connect to bank accounts or process payments.
