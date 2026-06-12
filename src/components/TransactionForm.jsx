import { useState } from 'react'

const CATEGORIES = ['Salary', 'Investment', 'Food' ,'Groceries', 'Transport', 'Entertainment', 'Shopping', 'Health', 'Rent', 'Others']

function TransactionForm({ onAdd }) {
  const [text, setText] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [category, setCategory] = useState('Food')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim() || !amount) return

    onAdd({
      text: text.trim(),
      amount: Math.abs(Number(amount)),
      type,
      category: type === 'income' ? 'Income' : category
    })

    setText('')
    setAmount('')
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h3>Add Transaction</h3>
      <div className="form-group">
        <label>Description</label>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g. Groceries"
        />
      </div>

      <div className="form-group">
        <label>Amount (₹)</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0"
        />
      </div>

      <div className="form-group">
        <label>Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>

      {type === 'expense' && (
        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.filter(c => c !== 'Salary').map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      )}

      <button type="submit">Add Transaction</button>
    </form>
  )
}

export default TransactionForm