import { useState } from 'react'
import { Review } from '../types'
import Stars from './Stars'

const MAX = 200

export default function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = review.text.length > MAX
  const text = expanded || !isLong ? review.text : review.text.slice(0, MAX) + '...'

  return (
    <div className="review">
      <Stars rating={review.rating} />
      <p className="review-text">{text}</p>
      {isLong && (
        <button className="expand-btn" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Mai puțin' : 'Mai mult'}
        </button>
      )}
    </div>
  )
}
