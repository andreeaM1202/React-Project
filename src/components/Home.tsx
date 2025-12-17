import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Product, Review } from '../types'
import Stars from './Stars'
import ErrorMessage from './ErrorMessage'

const API = 'http://localhost:8055'

const avgRating = (reviews: Review[]) =>
  reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API}/products`)
      if (!res.ok) throw new Error()
      setProducts(await res.json())
    } catch {
      setError('Nu s-a putut conecta la server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProducts() }, [])

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <div className="loading">Se încarcă...</div>
  if (error) return <ErrorMessage message={error} onRetry={fetchProducts} />

  return (
    <>
      <input
        className="search"
        type="text"
        placeholder="Caută produse..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="grid">
        {filtered.map(p => (
          <Link to={`/product/${p.id}`} key={p.id} className="card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <Stars rating={Math.round(avgRating(p.reviews))} />
            <p>{p.reviews.length} review-uri</p>
          </Link>
        ))}
      </div>
    </>
  )
}
