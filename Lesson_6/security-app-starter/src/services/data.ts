import api from './api'

interface DateQuery { from: string; to: string }

// Fetch expenses between dates
export async function fetchExpenses({ from, to }: DateQuery) {
  const { data } = await api.get('/api/expenses/dates', { params: { from, to } })
  return Array.isArray(data) ? data : (data?.data ?? [])
}

// Fetch all expenses (for statistics)
export async function fetchAllExpenses() {
  const { data } = await api.get('/api/expenses')
  return Array.isArray(data) ? data : (data?.data ?? [])
}

// Fetch categories
export async function fetchCategories() {
  const { data } = await api.get('/api/expenses/categories')
  return Array.isArray(data) ? data : (data?.data ?? [])
}

// Legacy function for backward compatibility
export async function fetchDates({ from, to }: DateQuery) {
  return fetchExpenses({ from, to })
}
