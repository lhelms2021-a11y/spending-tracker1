# 💰 Spending Tracker

A modern, professional spending tracker application built for working professionals to manage their personal finances with ease. Track income, expenses, and visualize your spending patterns with beautiful charts and an intuitive interface.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.6-cyan)

## ✨ Features

- **📊 Dashboard Overview**: View your total income, expenses, and balance at a glance
- **📈 Visual Analytics**: Interactive pie chart showing expense breakdown by category
- **💳 Transaction Management**: Add, edit, and delete transactions with ease
- **🏷️ Category Organization**: Organize transactions by predefined categories
- **📅 Monthly Filtering**: Filter transactions by month to track spending over time
- **🔍 Category Filtering**: Filter transactions by specific categories
- **💾 Local Storage**: All data is saved locally in your browser
- **🎨 Modern UI**: Beautiful, responsive design with smooth animations
- **📱 Mobile Friendly**: Fully responsive design that works on all devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎯 Usage

### Adding a Transaction

1. Click the **"Add Transaction"** button in the header
2. Select transaction type (Income or Expense)
3. Enter the amount
4. Add a description
5. Choose a category
6. Click **"Add"** to save

### Editing a Transaction

1. Find the transaction in the list
2. Click the **edit icon** (pencil)
3. Modify the details
4. Click **"Update"** to save changes

### Deleting a Transaction

1. Find the transaction in the list
2. Click the **delete icon** (trash)
3. The transaction will be removed immediately

### Filtering Transactions

- **By Month**: Use the calendar navigation buttons to switch between months
- **By Category**: Select a category from the dropdown filter

## 📂 Project Structure

```
spending-tracker/
├── src/
│   ├── components/
│   │   ├── Header.jsx              # App header with logo and add button
│   │   ├── Dashboard.jsx           # Dashboard with summary cards and chart
│   │   ├── TransactionList.jsx    # List of transactions with filters
│   │   └── AddTransactionModal.jsx # Modal for adding/editing transactions
│   ├── utils/
│   │   ├── cn.js                   # Utility for className merging
│   │   └── storage.js              # LocalStorage helper functions
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # Application entry point
│   └── index.css                   # Global styles and Tailwind imports
├── public/                         # Static assets
├── index.html                      # HTML template
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind CSS configuration
└── postcss.config.js               # PostCSS configuration
```

## 🎨 Categories

### Expense Categories
- 🍽️ Food & Dining
- 🚗 Transportation
- 🛍️ Shopping
- 🎬 Entertainment
- 💡 Bills & Utilities
- ⚕️ Healthcare
- 📚 Education
- 📌 Other

### Income Categories
- 💼 Salary
- 💻 Freelance
- 📈 Investment
- 🏢 Business
- 📌 Other

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Recharts** - Charting library for data visualization
- **date-fns** - Modern date utility library
- **LocalStorage API** - Client-side data persistence

## 🎨 Design Philosophy

This application is designed specifically for working professionals with:

- **Clean, modern interface** - Professional look and feel
- **Intuitive navigation** - Easy to use without a learning curve
- **Quick actions** - Add transactions in seconds
- **Visual insights** - Understand spending patterns at a glance
- **Mobile-first** - Manage finances on the go

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔒 Privacy

All your financial data is stored locally in your browser using LocalStorage. No data is sent to any server, ensuring complete privacy and security of your financial information.

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💡 Future Enhancements

- Export data to CSV/PDF
- Budget setting and alerts
- Recurring transactions
- Multiple currency support
- Dark mode
- Cloud sync (optional)
- Advanced analytics and reports

---

Built with ❤️ for working professionals who want to take control of their finances.
