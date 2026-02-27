import { PRODUCT_STATUSES } from '../../constants'

export function ProductFilters({ categories, colors, filters, onFilterChange }) {
  const { categoryId, status, colorId, search } = filters

  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={categoryId}
          onChange={(e) => onFilterChange({ categoryId: e.target.value })}
        >
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={status}
          onChange={(e) => onFilterChange({ status: e.target.value })}
        >
          {PRODUCT_STATUSES.map((s) => (
            <option key={s.value || 'all'} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <label htmlFor="color">Color</label>
        <select
          id="color"
          value={colorId}
          onChange={(e) => onFilterChange({ colorId: e.target.value })}
        >
          <option value="">All</option>
          {colors.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => onFilterChange({ search: e.target.value })}
        />
      </div>
    </div>
  )
}
