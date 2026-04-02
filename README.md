# 💎 Zorvyn Finance Dashboard - Frontend Intern Assessment

A modern, full-stack personal finance management dashboard built with **Next.js 15**, focusing on a premium user experience, role-based access control, and high-performance data visualizations.

---

## 🚀 Introduction
**Zorvyn Finance** is a specialized dashboard designed for tracking real-time financial activity. It provides users with a clean, "fintech" aesthetic and a seamless interface to monitor balances, income, and expenses. The application emphasizes accessibility and responsive design, ensuring a consistent experience across all devices.

## 🛠️ Tech Stack
This project leverages the latest web technologies for a "Production-Ready" feel:
- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/) - React Framework for the Web.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) - For smooth page transitions and interactive elements.
- **Charts**: [Recharts](https://recharts.org/) - Composable charting library for data visualization.
- **Icons**: [Lucide React](https://lucide.dev/) - Beautifully simple, pixel-perfect icons.

## ✨ Key Features
- **🔑 Role-Based UI (RBAC)**: 
  - Dynamic switching between **Admin** and **Viewer** roles.
  - **Admin**: Full access to add, edit, and delete transactions.
  - **Viewer**: Read-only access with disabled management actions and a "Read-only" security badge.
- **📊 Interactive Analytics**: 
  - Real-time **Balance Trend** (Line Chart) and **Spending Categories** (Pie Chart).
  - Custom styled tooltips for precise data reading on hover.
- **💡 Financial Insights**: 
  - Automatically calculated summaries for Total Balance, Monthly Income, and Monthly Expenses.
  - Insights engine identifying top spending categories and financial health.
- **📱 Responsive Design**: 
  - Mobile-first approach with a smooth, animated **Hamburger Menu** for small screens.
  - Flexible grid layouts for tablet and desktop views.
- **💾 Data Persistence**: 
  - User role preferences are persisted in `LocalStorage` to maintain state across refreshes.
  - Transactions are managed via a lightweight internal API with local file persistence.
- **♿ Accessibility Improvements**: 
  - High-contrast search bars with optimized text colors (`slate-950` for inputs, `slate-500` for placeholders) for perfect readability.
  - Semantic HTML structure and focus states.

## ⚙️ Setup Instructions
Follow these steps to run the project locally:

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd zorvyn-finance
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application in action.

## 👤 Author
**Sarthak Sharma**  
*Frontend Intern Assessment - Zorvyn Finance*

---
*Built with ❤️ using Next.js and Tailwind CSS.*
