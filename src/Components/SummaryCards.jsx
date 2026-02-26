import { useExpenses } from "../Context/ExpenseContext"

function SummaryCards({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0)

  // Total per category
  const categoryTotals = expenses.reduce((acc, e) => {
    const category = e.category || "Others"
    if (!acc[category]) acc[category] = 0
    acc[category] += e.amount
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {/* Overall totals */}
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

      {/* Totals per category */}
      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(categoryTotals).map(([category, total]) => (
          <div
            key={category}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow"
          >
            <h3 className="font-semibold">{category}</h3>
            <p className="text-xl font-bold mt-2">₹ {total}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SummaryCards