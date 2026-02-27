import { config } from '../config'

class ApiError extends Error {
  constructor(message, status, body) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.body = body
  }
}

async function request(endpoint, options = {}) {
  const url = `${config.apiBaseUrl}${endpoint}`
  const { signal, ...fetchOptions } = options

  const res = await fetch(url, { ...fetchOptions, signal })

  if (!res.ok) {
    let body
    try {
      body = await res.json()
    } catch {
      body = await res.text()
    }
    throw new ApiError(res.statusText, res.status, body)
  }

  return res.json()
}

export const api = {
  get: (endpoint, options) => request(endpoint, { method: 'GET', ...options }),
}
export { ApiError }
