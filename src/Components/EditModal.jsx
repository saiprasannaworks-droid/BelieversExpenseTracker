import { useState, useEffect } from "react"
import { useExpenses } from "../Context/ExpenseContext"

const categories = ["Food", "Travel", "Bills", "Others"]

function EditModal({ isOpen, onClose, expense }) {
  const { updateExpense } = useExpenses()

  const [form, setForm] = useState({
    id: "",
    amount: "",
    category: "Food",
    date: "",
    note: "",
  })

  useEffect(() => {
    if (expense) setForm(expense)
  }, [expense])

  if (!isOpen || !expense) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    updateExpense({ ...form, amount: Number(form.amount) })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg p-8 transform transition-all scale-100">
        <h2 className="text-2xl font-bold mb-6">Edit Expense</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="number"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            placeholder="Amount"
            className="w-full p-3 rounded-xl border dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />

          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full p-3 rounded-xl border dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition"
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>

          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full p-3 rounded-xl border dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />

          <textarea
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            placeholder="Note"
            rows="3"
            className="w-full p-3 rounded-xl border dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />

          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-gray-300 dark:bg-slate-700"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg hover:scale-105 transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditModal