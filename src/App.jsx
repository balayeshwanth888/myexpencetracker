import { useState, useMemo } from 'react'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import Summary from './components/Summary'
import PieChartView from './components/PieChartView'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState([
    
    { id: 1, text: 'Hostel', amount: 16125, type: 'expense', category: 'Rent' },
    { id: 2, text: 'current', amount: 400, type: 'expense', category: 'others' },
    { id: 3, text: 'chicken', amount: 300, type: 'expense', category: 'food' },
    { id: 4, text: 'Salary', amount: 10866, type: 'income', category: 'Salary' },
    { id: 5, text: 'donation', amount: 10000, type: 'expence', category: 'others' },
    { id: 6, text: 'rapido', amount: 123, type: 'expense', category: 'Transport' },
    { id: 7, text: 'sssidly', amount: 209, type: 'expense', category: 'food' },
    { id: 8, text: 'rapido', amount: 51, type: 'expense', category: 'Transport' },
    { id: 9, text: 'rapido', amount: 44, type: 'expense', category: 'Transport' },
    { id: 10, text: 'rapido', amount: 51, type: 'expense', category: 'Transport' },
    { id: 11, text: 'rapido', amount: 54, type: 'expense', category: 'Transport' },
    { id: 12, text: 'rapido', amount: 34.40, type: 'expense', category: 'Transport' },
    { id: 13, text: 'rapido', amount: 51, type: 'expense', category: 'Transport' },
    { id: 14, text: 'rapido', amount: 38.04, type: 'expense', category: 'Transport' },
    { id: 15, text: 'rapido', amount: 54, type: 'expense', category: 'Transport' },
    { id: 16, text: 'rapido', amount: 35, type: 'expense', category: 'Transport' },
    { id: 17, text: 'drink', amount: 20, type: 'expense', category: 'food' },
    { id: 18, text: 'lunch', amount: 150, type: 'expense', category: 'food' },
    { id: 19, text: 'vellanki foods', amount: 66, type: 'expense', category: 'food' },
    { id: 20, text: 'tiffin', amount: 25, type: 'expense', category: 'food' },
    { id: 21, text: 'notebook', amount: 132, type: 'expense', category: 'others' },
    { id: 22, text: 'charger and wire', amount: 404, type: 'expense', category: 'others' },
    { id: 23, text: 'MF', amount: 2000, type: 'expense', category: 'Investment' },
    { id: 24, text: 'medcine', amount: 430, type: 'expense', category: 'Health' },
    { id: 25, text: 'OTT', amount: 499, type: 'expense', category: 'Entertainment' },
    { id: 26, text: 'Dmart', amount: 690, type: 'expense', category: 'Groceries' },
    { id: 27, text: 'Pants', amount: 1520, type: 'expense', category: 'Shopping' },






  ])

  const addTransaction = (transaction) => {
    setTransactions([
      ...transactions,
      { ...transaction, id: Date.now() }
    ])
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const balance = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0)
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0)
    return { income, expense, total: income - expense }
  }, [transactions])

  const expenseByCategory = useMemo(() => {
    const map = {}
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        map[t.category] = (map[t.category] || 0) + t.amount
      })
    return map
  }, [transactions])

  return (
    <div className="app">
      <h1>Expence Tracker</h1>
      <Summary balance={balance} />
      <div className="content">
        <div className="left-panel">
          <TransactionForm onAdd={addTransaction} />
          <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </div>
        <div className="right-panel">
          <PieChartView data={expenseByCategory} />
        </div>
      </div>
    </div>
  )
}

export default App