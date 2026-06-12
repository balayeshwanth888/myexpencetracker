function Summary({ balance }) {
  return (
    <div className="summary">
      <div className="summary-card">
        <h4>Balance</h4>
        <p className={balance.total >= 0 ? 'positive' : 'negative'}>
          ₹{balance.total.toLocaleString()}
        </p>
      </div>
      <div className="summary-card">
        <h4>Income</h4>
        <p className="positive">₹{balance.income.toLocaleString()}</p>
      </div>
      <div className="summary-card">
        <h4>Expense</h4>
        <p className="negative">₹{balance.expense.toLocaleString()}</p>
      </div>
    </div>
  )
}

export default Summary