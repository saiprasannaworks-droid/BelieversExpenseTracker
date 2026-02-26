function FilterBar({ filters, setFilters, categories }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow flex flex-col md:flex-row gap-4">
      <select
        value={filters.category}
        onChange={(e) =>
          setFilters({ ...filters, category: e.target.value })
        }
        className="p-2 border rounded dark:bg-slate-700"
      >
        {categories.map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Search by note..."
        value={filters.search}
        onChange={(e) =>
          setFilters({ ...filters, search: e.target.value })
        }
        className="p-2 border rounded dark:bg-slate-700 flex-1"
      />
    </div>
  )
}

export default FilterBar