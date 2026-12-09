export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-ink/5 rounded-xl ${className}`} />
  )
}

export function SkeletonCard() {
  return (
    <div className="bg-ink/[0.03] border border-ink/10 rounded-2xl p-6 space-y-4">
      <Skeleton className="w-12 h-12" />
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  )
}

export function SkeletonChart() {
  return (
    <div className="bg-ink/[0.03] border border-ink/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-8 w-24" />
      </div>
      <Skeleton className="h-[300px] w-full" />
    </div>
  )
}
