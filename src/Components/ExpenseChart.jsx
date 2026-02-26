import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts"

const COLORS = ["#6366F1","#22C55E","#F59E0B","#EF4444","#3B82F6","#A855F7","#10B981","#F43F5E","#8B5CF6","#F97316"]

function ExpenseChart({ expenses }) {
  const chartData = expenses.map((e, idx) => ({
    name: `${e.category}: ${e.note || e.date || e.id}`,
    value: e.amount,
    color: COLORS[idx % COLORS.length],
  }))

  if (!chartData.length) return (
    <div className="backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 p-10 rounded-3xl shadow-xl text-center">
      No data for chart
    </div>
  )

  return (
    <div className="backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 p-8 rounded-3xl shadow-xl">
      <h2 className="text-2xl font-bold mb-6">Spending Breakdown</h2>

      <div className="w-full h-[350px]">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              innerRadius={70}
              paddingAngle={4}
              cornerRadius={8}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius:"12px",
                border:"none",
                boxShadow:"0 10px 25px rgba(0,0,0,0.1)"
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ExpenseChart