import { Skeleton } from "@/components/ui/skeleton"

export default function AILoading() {
  const skeletons = Array.from({ length: 4 })

  return (
    <div className="page-container">
      <div className="page-hero">
        <Skeleton className="h-5 w-28 mb-3" />
        <Skeleton className="h-11 w-64 mb-3" />
        <Skeleton className="h-5 w-96 max-w-full" />
      </div>

      <div className="flex flex-col gap-6">
        <div className="cg-explorer-bar mb-0">
          <Skeleton className="h-10 w-80 max-w-full" />
          <Skeleton className="h-10 w-40" />
        </div>

        <div className="cg-catalog-grid">
          {skeletons.map((_, i) => (
            <Skeleton key={i} className="h-60 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  )
}
