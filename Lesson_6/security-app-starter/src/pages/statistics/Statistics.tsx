import { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
// Update the import path if the services/data file is located elsewhere, for example:
import { fetchAllExpenses, fetchCategories } from '../../services/data'
// Or create the file at '../services/data.ts' and export the required functions.

interface Expense {
  id: number
  amount: number
  category: string
  date: string
  description: string
}

interface CategoryData {
  name: string
  value: number
  color: string
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF6B6B', '#4ECDC4', '#45B7D1']

export default function Statistics() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const [expensesData, categoriesData] = await Promise.all([
        fetchAllExpenses(),
        fetchCategories()
      ])
      setExpenses(expensesData)
      setCategories(categoriesData.map((cat: any) => cat.category))
    } catch (e: any) {
      setError(e?.message ?? 'Failed to load statistics')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  // Calculate statistics
  const totalAmount = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0)
  
  const expensesByCategory = expenses.reduce((acc, expense) => {
    const category = expense.category
    acc[category] = (acc[category] || 0) + Number(expense.amount)
    return acc
  }, {} as Record<string, number>)

  const chartData: CategoryData[] = Object.entries(expensesByCategory).map(([category, amount], index) => ({
    name: category,
    value: Number(amount.toFixed(2)),
    color: COLORS[index % COLORS.length]
  }))

  const topCategories = chartData
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)

  return (
    <section className="card">
      <div className="card-header">
        <h2>Expense Statistics</h2>
        <button className="btn" onClick={load} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>
      
      {error && <div className="error">{error}</div>}
      
      {!loading && expenses.length > 0 && (
        <>
          <div className="summary">
            <h3>Total Expenses: ${totalAmount.toFixed(2)}</h3>
            <p>Total Transactions: {expenses.length}</p>
            <p>Categories: {categories.length}</p>
          </div>

          <div className="charts-container">
            <div className="chart-section">
              <h3>Expenses by Category</h3>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="top-categories">
              <h3>Top 5 Categories</h3>
              <div className="category-list">
                {topCategories.map((category, index) => (
                  <div key={category.name} className="category-item">
                    <div className="category-rank">#{index + 1}</div>
                    <div className="category-name">{category.name}</div>
                    <div className="category-amount">${category.value.toFixed(2)}</div>
                    <div className="category-percentage">
                      {((category.value / totalAmount) * 100).toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
      
      {!loading && expenses.length === 0 && (
        <p className="muted">No expenses found. Please run the seed script to populate data.</p>
      )}
    </section>
  )
}
