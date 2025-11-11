import { useState, useEffect } from 'react'
import { Wallet, TrendingUp, TrendingDown, Plus, Filter, Calendar, DollarSign, Tag, Trash2, Edit2 } from 'lucide-react'
import { format, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns'
import { loadFromStorage, saveToStorage } from './utils/storage'
import Dashboard from './components/Dashboard'
import TransactionList from './components/TransactionList'
import AddTransactionModal from './components/AddTransactionModal'
import Header from './components/Header'

function App() {
  const [transactions, setTransactions] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterMonth, setFilterMonth] = useState(new Date())
  const [editingTransaction, setEditingTransaction] = useState(null)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = loadFromStorage()
    if (savedData && savedData.transactions) {
      setTransactions(savedData.transactions)
    }
  }, [])

  // Save data to localStorage whenever transactions change
  useEffect(() => {
    if (transactions.length > 0) {
      saveToStorage({ transactions })
    }
  }, [transactions])

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    }
    setTransactions([newTransaction, ...transactions])
  }

  const updateTransaction = (id, updatedTransaction) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...updatedTransaction, id, date: t.date } : t
    ))
    setEditingTransaction(null)
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTransaction(null)
  }

  // Filter transactions
  const filteredTransactions = transactions.filter(transaction => {
    const transactionDate = new Date(transaction.date)
    const monthStart = startOfMonth(filterMonth)
    const monthEnd = endOfMonth(filterMonth)
    
    const isInMonth = isWithinInterval(transactionDate, { start: monthStart, end: monthEnd })
    const matchesCategory = filterCategory === 'all' || transaction.category === filterCategory
    
    return isInMonth && matchesCategory
  })

  // Calculate totals
  const income = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0)

  const expenses = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0)

  const balance = income - expenses

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header onAddTransaction={() => setIsModalOpen(true)} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Dashboard 
          income={income}
          expenses={expenses}
          balance={balance}
          transactions={filteredTransactions}
        />

        <TransactionList
          transactions={filteredTransactions}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          filterMonth={filterMonth}
          setFilterMonth={setFilterMonth}
          onEdit={handleEdit}
          onDelete={deleteTransaction}
        />
      </main>

      {isModalOpen && (
        <AddTransactionModal
          onClose={handleCloseModal}
          onAdd={addTransaction}
          onUpdate={updateTransaction}
          editingTransaction={editingTransaction}
        />
      )}
    </div>
  )
}

export default App
