# Modern Finance Dashboard UI

A premium, interactive, and responsive finance dashboard built with React, Vite, and Recharts. This project showcases a clean interface for tracking financial activity, exploring transactions, and understanding spending patterns.

## Features

- **Executive Summary**: Real-time cards for Balance, Income, and Expenses with trend indicators.
- **Data Visualizations**: 
  - **Balance Trend**: Interactive Area Chart showing net balance changes over the last 14 days.
  - **Spending Breakdown**: Categorical expense analysis via a Donut Chart.
- **Advanced Transactions Table**:
  - Full-text search across descriptions and categories.
  - Multi-filtering by transaction type (Income/Expense) and categories.
  - Paginated view for better performance.
- **Role-Based UI (RBAC Simulation)**:
  - **Admin**: Full access to view and manage (simulate delete/edit) transactions.
  - **Viewer**: Read-only access to the dashboard.
- **Deep Insights**: Automated analysis of spending health, monthly comparisons, and top category identification.
- **Premium Design**: Dark mode-first aesthetic with Glassmorphism, smooth Framer Motion transitions, and a mobile-friendly responsive layout.

## Tech Stack

- **Framework**: React 19 (Vite)
- **Styling**: Vanilla CSS (CSS Variables) with Tailwind-like utility classes for layout.
- **Icons**: Lucide React
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd finance-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

- `src/context/`: FinanceProvider for global state management and mock data generation.
- `src/components/`: Modular UI components (Sidebar, Header, Overview, etc.).
- `src/styles/`: Global CSS variables and glassmorphism utilities.

## Human-Centric Note

This dashboard was developed with a focus on UX/UI best practices. The code is structured for scalability and maintainability, avoiding complex boilerplate in favor of clear, readable logic. Mock data is generated dynamically to provide a realistic experience upon first run.
