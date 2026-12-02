# System workflow / architecture mapping

```text
                    STUDENT EXPENSE TRACKER
                              |
          +-------------------+-------------------+
          |                   |                   |
      ADD EXPENSE        MONTHLY BUDGET       TRANSACTIONS
          |                   |                   |
   Enter expense name   Enter budget amount  Load saved expenses
   Enter amount         Validate amount      Search / filter
   Choose category      Save budget          Delete selected item
   Select date               |                   |
          |             Compare monthly             |
          |               spending                  |
          +-------------------+-------------------+
                              |
                       SPENDING INSIGHTS
                              |
                  Group expenses by category
                              |
                  Calculate category totals
                              |
                 Display proportional chart
```

## Where each block is implemented

- `index.html`: dashboard, transaction table, expense form, budget form, and insights containers.
- `css/style.css`: responsive dashboard, sidebar, cards, dialogs, table, and chart styling.
- `js/app.js`: application logic.
  - `loadExpenses()` loads saved expense records.
  - `save()` persists expenses and budget.
  - `render()` updates dashboard statistics and budget status.
  - `renderTransactions()` displays, searches, filters, and lists transactions.
  - `renderCategories()` groups monthly expenses and builds the category chart.
  - Expense form event handler validates and saves a new expense.
  - Budget form event handler validates and updates the monthly budget.
- Browser `localStorage`: local persistence layer; no backend is required.

## Main data model

Each expense is stored as an object containing:
- `id`: unique record identifier
- `title`: expense description
- `amount`: numeric expense amount
- `category`: selected spending category
- `date`: expense date in `YYYY-MM-DD` format
- `createdAt`: record creation timestamp

The monthly total is calculated by adding expense amounts whose date belongs to the current month. Remaining budget is calculated as `monthly budget - monthly spending`.
