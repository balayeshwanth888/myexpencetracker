function TransactionList({ transactions, onDelete }) {
  return (
    <div className="transaction-list">
      <h3>History</h3>
      {transactions.length === 0 && <p className="empty">No transactions yet.</p>}
      <ul>
        {transactions.slice().reverse().map(t => (
          <li key={t.id} className={t.type === 'income' ? 'income-item' : 'expense-item'}>
            <div className="item-info">
              <span className="item-text">{t.text}</span>
              <span className="item-category">{t.category}</span>
            </div>
            <span className="item-amount">
              {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
            </span>
            <button className="delete-btn" onClick={() => onDelete(t.id)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TransactionList