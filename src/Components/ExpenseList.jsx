import { useState } from "react"
import EditModal from "./EditModal"
import { useExpenses } from "../Context/ExpenseContext"

function ExpenseList({ expenses, categories }) {
  const { deleteExpense } = useExpenses()
  const [selected, setSelected] = useState(null)
  const [open, setOpen] = useState(false)

  if (expenses.length === 0) {
    return (
      <div className="backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 p-10 rounded-3xl shadow-xl text-center">
        No expenses yet.
      </div>
    )
  }

  return (
    <>
      <div className="backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 p-8 rounded-3xl shadow-xl space-y-6">
        
        {/* Header showing sort info */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Expense History</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Total Entries: {expenses.length}
          </p>
        </div>

        <div className="space-y-4">
          {expenses.map((e) => (
            <div
              key={e.id}
              className="group bg-white/70 dark:bg-slate-900/60 p-5 rounded-2xl shadow-md hover:shadow-2xl transition flex justify-between items-center"
            >
              <div className="space-y-1">
                <p className="text-lg font-semibold">₹ {e.amount}</p>
                <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                  {e.category}
                </span>
                <p className="text-sm text-slate-500 dark:text-slate-400">{e.date}</p>
                {e.note && (
                  <p className="text-sm italic text-slate-600 dark:text-slate-400">
                    "{e.note}"
                  </p>
                )}
              </div>

              <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => {
                    setSelected(e)
                    setOpen(true)
                  }}
                  className="px-4 py-2 rounded-xl bg-yellow-500 text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteExpense(e.id)}
                  className="px-4 py-2 rounded-xl bg-red-500 text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Modal */}
      <EditModal
        isOpen={open}
        onClose={() => setOpen(false)}
        expense={selected}
      />
    </>
  )
}

export default ExpenseList