import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Product } from '../types'
import Stars from './Stars'
import ErrorMessage from './ErrorMessage'
import ReviewCard from './ReviewCard'

const API = 'http://localhost:8055'
const MAX_LENGTH = 1000

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [text, setText] = useState('')
  const [rating, setRating] = useState(5)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const loadProduct = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API}/products/${id}`)
      if (!res.ok) throw new Error()
      const data = await res.json()
      setProduct(Array.isArray(data) ? data[0] : data)
    } catch {
      setError('Nu s-a putut conecta la server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadProduct() }, [id])

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    if (text.length > MAX_LENGTH) {
      setSubmitError(`Maxim ${MAX_LENGTH} caractere.`)
      return
    }
    setSubmitError(null)
    try {
      const res = await fetch(`${API}/products/${id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, rating })
      })
      if (!res.ok) throw new Error()
      setText('')
      setRating(5)
      loadProduct()
    } catch {
      setSubmitError('Eroare la trimitere.')
    }
  }

  if (loading) return <div className="loading">Se încarcă...</div>
  if (error) return <ErrorMessage message={error} onRetry={loadProduct} />
  if (!product) return <p>Produsul nu a fost găsit.</p>

  return (
    <div className="detail">
      <button onClick={() => navigate('/')}>← Înapoi</button>
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p>{product.description}</p>

      <h3>Review-uri ({product.reviews.length})</h3>
      {product.reviews.map(r => <ReviewCard key={r.id} review={r} />)}

      <h3>Adaugă review</h3>
      <form onSubmit={submitReview}>
        <Stars rating={rating} onClick={setRating} />
        <div className="textarea-container">
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Scrie review..."
            maxLength={MAX_LENGTH}
          />
          <span className={`char-count ${text.length > MAX_LENGTH * 0.9 ? 'warning' : ''}`}>
            {text.length}/{MAX_LENGTH}
          </span>
        </div>
        {submitError && <p className="form-error">{submitError}</p>}
        <button type="submit">Trimite</button>
      </form>
    </div>
  )
}
