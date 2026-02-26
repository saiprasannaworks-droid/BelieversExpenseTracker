function FilterBar({ filters, setFilters, sortBy, setSortBy, categories }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow flex flex-col md:flex-row gap-4 items-center justify-between">
      
      {/* Category filter */}
      <div className="flex items-center gap-2">
        <label className="font-semibold">Category:</label>
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="p-2 border rounded dark:bg-slate-700"
        >
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Search filter */}
      <div className="flex-1">
        <input
          type="text"
          placeholder="Search by note..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="p-2 border rounded dark:bg-slate-700 w-full"
        />
      </div>

      {/* Sort by */}
      <div className="flex items-center gap-2">
        <label className="font-semibold">Sort By:</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="p-2 border rounded dark:bg-slate-700"
        >
          <option value="recent">Most Recent</option>
          <option value="highest">Highest Amount</option>
        </select>
      </div>

    </div>
  )
}

export default FilterBar