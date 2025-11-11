import { TrendingUp, TrendingDown, Wallet, PieChart } from 'lucide-react'
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

const COLORS = {
  'Food & Dining': '#ef4444',
  'Transportation': '#f59e0b',
  'Shopping': '#8b5cf6',
  'Entertainment': '#ec4899',
  'Bills & Utilities': '#3b82f6',
  'Healthcare': '#10b981',
  'Education': '#06b6d4',
  'Other': '#6b7280',
  'Salary': '#22c55e',
  'Freelance': '#14b8a6',
  'Investment': '#a855f7',
  'Business': '#f97316',
}

export default function Dashboard({ income, expenses, balance, transactions }) {
  // Calculate category breakdown
  const categoryData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, transaction) => {
      const category = transaction.category
      if (!acc[category]) {
        acc[category] = 0
      }
      acc[category] += parseFloat(transaction.amount)
      return acc
    }, {})

  const chartData = Object.entries(categoryData).map(([name, value]) => ({
    name,
    value: parseFloat(value.toFixed(2)),
  }))

  return (
    <div className="space-y-6 mb-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-600 mb-1">Total Income</p>
              <p className="text-3xl font-bold text-green-700">${income.toFixed(2)}</p>
            </div>
            <div className="bg-green-500 p-3 rounded-xl">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-red-50 to-rose-50 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-600 mb-1">Total Expenses</p>
              <p className="text-3xl font-bold text-red-700">${expenses.toFixed(2)}</p>
            </div>
            <div className="bg-red-500 p-3 rounded-xl">
              <TrendingDown className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        <div className={`card bg-gradient-to-br ${balance >= 0 ? 'from-blue-50 to-cyan-50 border-blue-200' : 'from-orange-50 to-red-50 border-orange-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${balance >= 0 ? 'text-blue-600' : 'text-orange-600'} mb-1`}>Balance</p>
              <p className={`text-3xl font-bold ${balance >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>
                ${Math.abs(balance).toFixed(2)}
              </p>
            </div>
            <div className={`${balance >= 0 ? 'bg-blue-500' : 'bg-orange-500'} p-3 rounded-xl`}>
              <Wallet className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Expense Breakdown Chart */}
      {chartData.length > 0 && (
        <div className="card">
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-primary-600" />
            <h2 className="text-xl font-bold text-slate-900">Expense Breakdown</h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name] || COLORS['Other']} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                <Legend />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}
