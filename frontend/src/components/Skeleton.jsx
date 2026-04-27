import './Skeleton.css'

export function MovieCardSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-poster shimmer" />
      <div className="skeleton-info">
        <div className="skeleton-line shimmer" style={{width:'80%'}} />
        <div className="skeleton-line shimmer" style={{width:'50%'}} />
        <div className="skeleton-line shimmer" style={{width:'30%'}} />
      </div>
    </div>
  )
}

export function SkeletonGrid({ count = 10 }) {
  return (
    <div className="skeleton-grid">
      {[...Array(count)].map((_, i) => <MovieCardSkeleton key={i} />)}
    </div>
  )
}