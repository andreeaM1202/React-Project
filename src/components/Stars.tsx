type Props = { rating: number; onClick?: (r: number) => void }

export default function Stars({ rating, onClick }: Props) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(i => (
        <i
          key={i}
          className={i <= rating ? 'fa-solid fa-star' : 'fa-regular fa-star'}
          onClick={() => onClick?.(i)}
          style={{ cursor: onClick ? 'pointer' : 'default' }}
        />
      ))}
    </div>
  )
}
