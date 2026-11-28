import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

interface TableSkeletonProps {
  /** Number of placeholder rows to render. */
  rows?: number
  /** Tailwind width classes for each body column. */
  columns?: string[]
  selectable?: boolean
  className?: string
  tableClassName?: string
}

/**
 * Placeholder that mirrors the card-wrapped tables used across Huddle.
 * Purely presentational so it can be rendered from both server loading files
 * and client components while data is refreshing.
 */
export function TableSkeleton({
  rows = 10,
  columns = ["w-40", "w-24", "w-20", "w-16", "w-20", "w-16"],
  selectable = false,
  className,
  tableClassName,
}: TableSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-2xl border border-border/60 bg-card overflow-hidden shadow-sm mt-10",
        className,
      )}
    >
      <table className={cn("w-full text-left border-collapse", tableClassName)}>
        <thead>
          <tr className="border-b border-border/50 bg-muted/10">
            {selectable && (
              <th className="w-10 px-4 py-4">
                <Skeleton className="h-4 w-4" />
              </th>
            )}
            {columns.map((_, index) => (
              <th key={index} className="px-6 py-4">
                <Skeleton className="h-3 w-16" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, rowIndex) => (
            <tr key={rowIndex} className="border-b border-border/40 last:border-0">
              {selectable && (
                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-4" />
                </td>
              )}
              {columns.map((width, columnIndex) => (
                <td key={columnIndex} className="px-6 py-4">
                  <Skeleton className={cn("h-4", width)} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Placeholder rows for the workspace activity feed. */
export function ActivityListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div aria-hidden="true" className="space-y-2 divide-y">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-3 py-3 first:pt-0">
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-3/5" />
            <Skeleton className="h-3 w-2/5" />
          </div>
        </div>
      ))}
    </div>
  )
}

/** Placeholder rows for the member list on the settings page. */
export function MemberListSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div aria-hidden="true" className="divide-y divide-border">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-3 p-4">
          <Skeleton className="size-9 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-48 max-w-full" />
          </div>
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>
  )
}
