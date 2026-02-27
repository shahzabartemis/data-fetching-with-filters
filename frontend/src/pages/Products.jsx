import { useState, useEffect } from 'react'
import { useDebounce, useCategories, useColors, useProducts, useSettings } from '../hooks'
import { ProductFilters, ProductTable, Pagination } from '../components/products'
import { DEFAULT_PAGE_SIZE, SEARCH_DEBOUNCE_MS } from '../constants'

export default function Products() {
  const { data: settings, loading: settingsLoading } = useSettings()
  const { data: categories, loading: categoriesLoading } = useCategories()
  const { data: colors, loading: colorsLoading } = useColors()

  const filtersReady = !settingsLoading && !categoriesLoading && !colorsLoading

  const [categoryId, setCategoryId] = useState('')
  const [status, setStatus] = useState('')
  const [colorId, setColorId] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    if (filtersReady && !initialized) {
      setCategoryId(settings?.defaultCategoryId != null ? String(settings.defaultCategoryId) : '')
      setInitialized(true)
    }
  }, [filtersReady, settings, initialized])

  const searchDebounced = useDebounce(search, SEARCH_DEBOUNCE_MS)
  const { data: products, pagination, loading: productsLoading, error } = useProducts(
    { categoryId, status, colorId, search: searchDebounced, page },
    { enabled: filtersReady && initialized }
  )

  useEffect(() => {
    setPage(1)
  }, [categoryId, status, colorId, searchDebounced])

  const handleFilterChange = (updates) => {
    if ('categoryId' in updates) setCategoryId(updates.categoryId)
    if ('status' in updates) setStatus(updates.status)
    if ('colorId' in updates) setColorId(updates.colorId)
    if ('search' in updates) setSearch(updates.search)
  }

  const loading = settingsLoading || categoriesLoading || colorsLoading || productsLoading

  return (
    <div className="app">
      <h1>Products Catalog</h1>
      <ProductFilters
        categories={categories}
        colors={colors}
        filters={{ categoryId, status, colorId, search }}
        onFilterChange={handleFilterChange}
      />
      {error && (
        <p className="error">Failed to load products: {error.message}</p>
      )}
      {!loading && pagination.total > 0 && (
        <p className="results-summary">
          Showing {(pagination.page - 1) * DEFAULT_PAGE_SIZE + 1}-
          {Math.min(pagination.page * DEFAULT_PAGE_SIZE, pagination.total)} of {pagination.total} products
        </p>
      )}
      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <>
          <ProductTable products={products} />
          <Pagination
            page={page}
            totalPages={pagination.totalPages}
            total={pagination.total}
            pageSize={DEFAULT_PAGE_SIZE}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  )
}
