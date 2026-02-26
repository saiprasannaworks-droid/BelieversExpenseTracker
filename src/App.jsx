import { useState } from "react"
import ExpenseForm from "./Components/ExpenseForm"
import ExpenseList from "./Components/ExpenseList"
import ExpenseChart from "./Components/ExpenseChart"
import SummaryCards from "./Components/SummaryCards"
import FilterBar from "./Components/FilterBar"
import { useExpenses } from "./Context/ExpenseContext"

function App() {
  const { expenses } = useExpenses()

  const [filters, setFilters] = useState({
    category: "All",
    search: "",
  })

  const filteredExpenses = expenses.filter((e) => {
    const categoryMatch =
      filters.category === "All" ||
      (e.category || "").toLowerCase() === filters.category.toLowerCase()

    const searchMatch =
      (e.note || "").toLowerCase().includes(filters.search.toLowerCase())

    return categoryMatch && searchMatch
  })

  const categories = ["All", ...Array.from(new Set(expenses.map(e => e.category || "Others")))]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800 text-slate-800 dark:text-white p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center">
          Believers Expense Tracker
        </h1>

        <SummaryCards expenses={filteredExpenses} />

        <ExpenseForm />

        <FilterBar
          filters={filters}
          setFilters={setFilters}
          categories={categories}
        />

        <ExpenseChart expenses={filteredExpenses} />

        <ExpenseList expenses={filteredExpenses} categories={categories} />
      </div>
    </div>
  )
}

export default App