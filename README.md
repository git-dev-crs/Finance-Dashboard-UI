# Finance Dashboard UI

This project is a responsive, interactive Finance Dashboard built using modern frontend technologies.

## Tech Stack
- **React**: UI library
- **Vite**: Build tool and local dev server
- **Tailwind CSS**: Utility-first styling
- **React Context API**: Global state management
- **Recharts**: Charting library
- **Lucide-React**: SVG icons
- **date-fns**: Date manipulation utility

## State Management

Application state is managed natively using **React Context API** and **useState**. This directly satisfies the requirement for clear, cleanly modularized React state hooks mapping to global application state without external state dependency overhead.

The store (`src/context/FinanceContext.jsx`) manages:
- **`transactions`**: An array of mock transaction objects.
- **`role`**: The current user role (`admin` or `viewer`).
- **`searchQuery`** & **`categoryFilter`**: Used for filtering the transaction list.
- **Actions**: Methods like `setRole`, `setSearchQuery`, and `addTransaction` that update the state. The Context is injected securely at the `<App>` root layer via the `<FinanceProvider>` inside `src/main.jsx`.

## Role-Based Architecture (RBAC) Simulator

The application implements a dynamic frontend simulation of Role-Based Access Control (RBAC):
- The `role` ('admin' or 'viewer') is safely maintained within the global Context tree.
- **Viewer Mode**: The user is restricted to only viewing data. Data visualizations and tables render normally, but modification components (Edit, Add New) are decoupled from the render tree based on `role !== 'admin'`.
- **Admin Mode**: Additional UI elements (the "Add New" button in `TransactionList.jsx` and the "Edit" pencil icon on each `TransactionRow`) are rendered conditionally when the `role === 'admin'`. Check `src/components/transactions/TransactionList.jsx` to see the conditional rendering implementations.

## How to Run

1. `npm install`
2. `npm run dev`
