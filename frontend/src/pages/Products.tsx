import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../api/products'
import type { Product } from '../types'

const CATEGORIES = ['All', 'Electronics', 'Home', 'Kitchen', 'Stationery', 'Sports']

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [filtered, setFiltered] = useState<Product[]>([])
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getProducts()
      .then(p => { setProducts(p); setFiltered(p) })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function selectCategory(cat: string) {
    setCategory(cat)
    setFiltered(cat === 'All' ? products : products.filter(p => p.category === cat))
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">All Products</h1>

        {/* Category filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => selectCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-indigo-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && <p className="text-gray-400">Loading products…</p>}
        {error && <p className="text-red-500">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>

        {!loading && filtered.length === 0 && (
          <p className="text-gray-400 text-center py-16">No products in this category.</p>
        )}
      </div>
    </Layout>
  )
}
