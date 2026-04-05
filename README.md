# FinancePulse 💰

A modern, responsive Finance Dashboard built with **React + Vite + Tailwind CSS**.
Track income, expenses, and spending trends with rich charts, smart insights, and role-based access control.

---

## 🚀 Getting Started

```bash
cd finance-dashboard
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ✨ Features Implemented

### 1. Dashboard Overview
- **Summary Cards** – Total Balance, Total Income, Total Expenses with gradient chip design
- **Balance Trend Chart** – Area chart (Recharts) showing monthly income, expenses, and net balance over 6 months
- **Spending Donut Chart** – Pie/donut chart showing current-month spending breakdown by category with % labels

### 2. Transactions Section
- Full **transaction table** with Date, Description, Category, Type, and Amount columns
- **Search** by description or category (live filtering)
- **Type filter** – All / Income / Expense toggle pills
- **Sort** by Date or Amount with Asc/Desc direction toggle
- **Empty state** with friendly icon when no transactions match

### 3. Role-Based UI (Frontend Only)
- **Role Switcher** in the navbar toggles between `Admin` and `Viewer`
- **Admin** – sees Add, Edit, Delete buttons; can open the transaction modal
- **Viewer** – read-only; all mutation controls are hidden
- Role is persisted in localStorage across page refreshes

### 4. Smart Insights Panel
- **Highest Spending Category** – shows top spending category with colour coding
- **Month-over-Month Comparison** – percentage change in expenses vs previous month
- **Savings Tip** – recommends reducing the second-highest category

### 5. State Management
- Single **React Context + useReducer** pattern (`FinanceContext`)
- Centralised state: transactions, filters (search, type, sortField, sortDir), role, darkMode
- All derived values (filtered list, monthly trend, category spending, MoM stats) computed inside the context
- **localStorage persistence** for transactions, role, and dark-mode preference

---

## 🎨 Optional Features

| Feature | Status |
|---|---|
| Dark Mode Toggle | ✅ Navbar sun/moon toggle |
| localStorage Persistence | ✅ Transactions, role, dark mode |
| Smooth Animations | ✅ Hover lifts, shine effect, transitions |
| Export as CSV | ✅ "Export CSV" button in navbar |
| Modal for Add/Edit | ✅ Full-featured modal with validation |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 (functional components + hooks) |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Charts | Recharts |
| Icons | Lucide React |
| State | React Context API + `useReducer` |
| Persistence | Browser `localStorage` |
| Data | Static mock data (no backend) |

---

## 🔐 How Role-Based UI Works

1. The **role** is stored in global context (`'admin'` | `'viewer'`).
2. The **Navbar** has a role switcher with two buttons — clicking immediately updates context.
3. Components read `role` from context:
   - `TransactionTable` – renders Edit/Delete action buttons only when `role === 'admin'`
   - `Dashboard` – renders the "Add Transaction" button only when `role === 'admin'`
4. The modal is never accessible to a Viewer (the trigger button is hidden).
5. No server-side enforcement — this is a frontend-only demo.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx            # Top navigation, role switcher, dark mode
│   ├── SummaryCards.jsx      # Total balance / income / expenses cards
│   ├── BalanceTrendChart.jsx # Area chart – monthly trend
│   ├── SpendingPieChart.jsx  # Donut chart – category breakdown
│   ├── TransactionFilters.jsx# Search + type filter + sort controls
│   ├── TransactionTable.jsx  # Data table with admin actions
│   ├── TransactionModal.jsx  # Add/Edit modal with validation
│   └── InsightsPanel.jsx     # Smart spending insights
├── context/
│   └── FinanceContext.jsx    # Global state, derived data, actions
├── data/
│   └── mockData.js           # 50+ sample transactions (6 months)
├── pages/
│   └── Dashboard.jsx         # Main page assembling all components
├── App.jsx
├── main.jsx
└── index.css                 # Tailwind + custom glass/shine utilities
```

---

## 📌 Assumptions

- **Currency**: Indian Rupee (₹ / INR) – easily changed in format helpers.
- **"Current month"** for Insights/Pie chart is determined from the client's system clock.
- **No backend** – all data starts from `mockData.js` and lives in localStorage after first load.
- **Dark mode** is the default appearance; the toggle switches to a lighter variant.
- Role switching does not require a login flow — it's a UI demo only.
