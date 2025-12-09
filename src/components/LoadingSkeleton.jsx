const LoadingSkeleton = ({ lines = 3, image }) => {
  return (
    <div className="card" style={{ padding: '1rem' }}>
      {image && <div className="skeleton" style={{ height: image, borderRadius: '12px', marginBottom: '1rem' }} />}
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className="skeleton"
          style={{
            height: '12px',
            borderRadius: '8px',
            marginBottom: '0.6rem',
            width: `${80 + (idx % 2) * 15}%`,
          }}
        />
      ))}
    </div>
  )
}

export default LoadingSkeleton

