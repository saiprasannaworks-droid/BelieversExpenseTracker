import { useState } from "react"
import { useExpenses } from "../Context/ExpenseContext"

const categories = ["Food", "Travel", "Bills", "Others"]

function ExpenseForm() {
  const { addExpense } = useExpenses()

  const [form, setForm] = useState({
    amount: "",
    category: "Food",
    date: "",
    note: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.amount || !form.date) return

    addExpense({
      ...form,
      amount: Number(form.amount),
    })

    setForm({
      amount: "",
      category: "Food",
      date: "",
      note: "",
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow space-y-4"
    >
      <div className="grid md:grid-cols-4 gap-4">
        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
          className="p-2 border rounded dark:bg-slate-700"
        />

        <select
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
          className="p-2 border rounded dark:bg-slate-700"
        >
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          className="p-2 border rounded dark:bg-slate-700"
        />

        <input
          type="text"
          placeholder="Note"
          value={form.note}
          onChange={(e) =>
            setForm({ ...form, note: e.target.value })
          }
          className="p-2 border rounded dark:bg-slate-700"
        />
      </div>

      <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Add Expense
      </button>
    </form>
  )
}

export default ExpenseForm