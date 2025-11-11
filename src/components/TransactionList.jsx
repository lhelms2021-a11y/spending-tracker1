import { Filter, Calendar, Edit2, Trash2, ArrowUpCircle, ArrowDownCircle } from 'lucide-react'
import { format } from 'date-fns'

const CATEGORIES = {
  expense: ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Bills & Utilities', 'Healthcare', 'Education', 'Other'],
  income: ['Salary', 'Freelance', 'Investment', 'Business', 'Other']
}

const CATEGORY_ICONS = {
  'Food & Dining': '🍽️',
  'Transportation': '🚗',
  'Shopping': '🛍️',
  'Entertainment': '🎬',
  'Bills & Utilities': '💡',
  'Healthcare': '⚕️',
  'Education': '📚',
  'Salary': '💼',
  'Freelance': '💻',
  'Investment': '📈',
  'Business': '🏢',
  'Other': '📌',
}

export default function TransactionList({ 
  transactions, 
  filterCategory, 
  setFilterCategory,
  filterMonth,
  setFilterMonth,
  onEdit,
  onDelete 
}) {
  const allCategories = [...CATEGORIES.expense, ...CATEGORIES.income]

  const handlePreviousMonth = () => {
    const newDate = new Date(filterMonth)
    newDate.setMonth(newDate.getMonth() - 1)
    setFilterMonth(newDate)
  }

  const handleNextMonth = () => {
    const newDate = new Date(filterMonth)
    newDate.setMonth(newDate.getMonth() + 1)
    setFilterMonth(newDate)
  }

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold text-slate-900">Transactions</h2>
        
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* Month Filter */}
          <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
            <button
              onClick={handlePreviousMonth}
              className="p-2 hover:bg-white rounded-md transition-colors"
            >
              <Calendar className="w-4 h-4 text-slate-600" />
            </button>
            <span className="text-sm font-medium text-slate-700 px-2">
              {format(filterMonth, 'MMMM yyyy')}
            </span>
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-white rounded-md transition-colors"
            >
              <Calendar className="w-4 h-4 text-slate-600" />
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="select text-sm"
            >
              <option value="all">All Categories</option>
              {allCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-slate-500 text-lg font-medium">No transactions found</p>
          <p className="text-slate-400 text-sm mt-1">Add your first transaction to get started</p>
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className={`p-3 rounded-xl ${
                  transaction.type === 'income' 
                    ? 'bg-green-100' 
                    : 'bg-red-100'
                }`}>
                  {transaction.type === 'income' ? (
                    <ArrowUpCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <ArrowDownCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-slate-900">{transaction.description}</p>
                    <span className="text-lg">{CATEGORY_ICONS[transaction.category]}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-slate-500">{transaction.category}</span>
                    <span className="text-xs text-slate-400">
                      {format(new Date(transaction.date), 'MMM dd, yyyy')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <p className={`text-xl font-bold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}${parseFloat(transaction.amount).toFixed(2)}
                </p>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(transaction)}
                    className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
                    title="Edit transaction"
                  >
                    <Edit2 className="w-4 h-4 text-slate-600" />
                  </button>
                  <button
                    onClick={() => onDelete(transaction.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                    title="Delete transaction"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
