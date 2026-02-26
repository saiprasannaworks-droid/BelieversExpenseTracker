import { useState } from "react"
import ExpenseForm from "./Components/ExpenseForm"
import ExpenseList from "./Components/ExpenseList"
import ExpenseChart from "./Components/ExpenseChart"
import SummaryCards from "./Components/SummaryCards"
import FilterBar from "./Components/FilterBar"
import { useExpenses } from "./Context/ExpenseContext"

function App() {
  const { expenses } = useExpenses()

  // Filters
  const [filters, setFilters] = useState({
    category: "All",
    search: "",
  })

  const [sortBy, setSortBy] = useState("recent") // "recent" or "highest"

  // Filter expenses
  const filteredExpenses = expenses.filter((e) => {
    const categoryMatch =
      filters.category === "All" ||
      (e.category || "").toLowerCase() === filters.category.toLowerCase()

    const searchMatch =
      (e.note || "").toLowerCase().includes(filters.search.toLowerCase())

    return categoryMatch && searchMatch
  })

  // Sort expenses
  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    if (sortBy === "recent") return new Date(b.date) - new Date(a.date)
    if (sortBy === "highest") return b.amount - a.amount
    return 0
  })

  // Generate categories dynamically
  const categories = ["All", ...Array.from(new Set(expenses.map(e => e.category || "Others")))]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800 text-slate-800 dark:text-white p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center">Smart Expense Tracker</h1>

        <SummaryCards expenses={sortedExpenses} />

        <ExpenseForm />

        <FilterBar
          filters={filters}
          setFilters={setFilters}
          sortBy={sortBy}
          setSortBy={setSortBy}
          categories={categories}
        />

        <ExpenseChart expenses={sortedExpenses} />

        <ExpenseList expenses={sortedExpenses} categories={categories} />
      </div>
    </div>
  )
}

export default App