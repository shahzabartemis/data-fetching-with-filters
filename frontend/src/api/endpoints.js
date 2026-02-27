export const endpoints = {
  settings: () => '/settings',
  categories: () => '/categories',
  colors: () => '/colors',
  products: (params) => {
    const searchParams = new URLSearchParams(params)
    return `/products?${searchParams}`
  },
}
