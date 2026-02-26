import { createContext, useContext, useState, useEffect } from "react"

const ExpenseContext = createContext()

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (expense) => {
    setExpenses((prev) => [
      { ...expense, id: Date.now() },
      ...prev,
    ])
  }

  const updateExpense = (updatedExpense) => {
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === updatedExpense.id ? updatedExpense : e
      )
    )
  }

  const deleteExpense = (id) => {
    setExpenses((prev) =>
      prev.filter((e) => e.id !== id)
    )
  }

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        updateExpense,
        deleteExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  )
}

export const useExpenses = () => useContext(ExpenseContext)