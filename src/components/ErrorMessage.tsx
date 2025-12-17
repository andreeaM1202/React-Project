type Props = { message: string; onRetry?: () => void }

export default function ErrorMessage({ message, onRetry }: Props) {
  return (
    <div className="error-container">
      <div className="error-icon"></div>
      <p className="error-text">{message}</p>
      {onRetry && (
        <button className="error-retry" onClick={onRetry}>
          Încearcă din nou
        </button>
      )}
    </div>
  )
}
