import { Wallet, Plus } from 'lucide-react'

export default function Header({ onAddTransaction }) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-2.5 rounded-xl shadow-lg">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Spending Tracker</h1>
              <p className="text-sm text-slate-500">Manage your finances with ease</p>
            </div>
          </div>
          
          <button
            onClick={onAddTransaction}
            className="btn-primary shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Add Transaction</span>
          </button>
        </div>
      </div>
    </header>
  )
}
