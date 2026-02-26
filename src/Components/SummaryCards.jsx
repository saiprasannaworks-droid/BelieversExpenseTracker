function SummaryCards({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0)
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow">
        <h2>Total Spending</h2>
        <p className="text-3xl font-bold mt-2">₹ {total}</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow">
        <h2>Total Entries</h2>
        <p className="text-3xl font-bold mt-2">{expenses.length}</p>
      </div>
    </div>
  )
}

export default SummaryCards