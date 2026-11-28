import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
  ActivityListSkeleton,
  MemberListSkeleton,
  TableSkeleton,
} from "@/components/skeletons/table-skeleton"

export function PageHeaderSkeleton({ action = false }: { action?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="space-y-2">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>
      {action && <Skeleton className="hidden h-9 w-28 sm:block" />}
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div aria-hidden="true" className="py-8 px-6 space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-9 w-72 max-w-full" />
        <Skeleton className="h-4 w-56" />
      </div>

      <div>
        <Skeleton className="mb-4 h-6 w-44" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <Card key={index} className="gap-4">
              <CardHeader className="pb-3">
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <Skeleton className="h-9 w-12" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-32" />
          </CardHeader>
          <CardContent className="space-y-3">
            {[0, 1, 2].map((index) => (
              <Skeleton key={index} className="h-14 w-full rounded-lg" />
            ))}
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <Skeleton className="h-5 w-32" />
          </CardHeader>
          <CardContent>
            <ActivityListSkeleton rows={5} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export function TasksSkeleton() {
  return (
    <div aria-hidden="true" className="py-8 px-6 space-y-6">
      <PageHeaderSkeleton action />

      <div className="flex flex-wrap gap-3">
        <Skeleton className="h-9 w-full sm:max-w-xs sm:flex-1" />
        <Skeleton className="h-9 w-48" />
        <Skeleton className="h-9 w-40" />
        <Skeleton className="h-9 w-40" />
        <Skeleton className="h-9 w-45" />
      </div>

      <TableSkeleton
        rows={10}
        selectable
        columns={["w-44", "w-24", "w-20", "w-16", "w-20", "w-16"]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <Skeleton className="h-4 w-40" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-20" />
        </div>
      </div>
    </div>
  )
}

export function MyTasksSkeleton() {
  return (
    <div aria-hidden="true" className="py-8 px-12 mx-auto max-w-6xl">
      <div className="text-center sm:text-left">
        <Skeleton className="mx-auto h-9 w-40 sm:mx-0" />
        <Skeleton className="mx-auto mt-2 h-4 w-56 sm:mx-0" />
      </div>
      <TableSkeleton rows={8} columns={["w-56", "w-20", "w-20", "w-24"]} />
    </div>
  )
}

export function ActivitySkeleton() {
  return (
    <div aria-hidden="true" className="py-8 px-12 mx-auto max-w-6xl space-y-6">
      <div className="text-center sm:text-left">
        <Skeleton className="mx-auto h-9 w-36 sm:mx-0" />
        <Skeleton className="mx-auto mt-2 h-4 w-72 sm:mx-0" />
      </div>
      <div className="rounded-lg border bg-card p-6">
        <ActivityListSkeleton rows={8} />
      </div>
    </div>
  )
}

export function MembersSkeleton() {
  return (
    <div aria-hidden="true" className="py-8 px-12 mx-auto max-w-6xl space-y-6">
      <div className="text-center sm:text-left">
        <Skeleton className="mx-auto h-9 w-36 sm:mx-0" />
        <Skeleton className="mx-auto mt-2 h-4 w-64 sm:mx-0" />
      </div>
      <TableSkeleton rows={6} columns={["w-40", "w-52", "w-24", "w-20"]} />
      <div className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
        <Skeleton className="h-5 w-40" />
        <MemberListSkeleton rows={2} />
      </div>
    </div>
  )
}

export function SettingsSkeleton() {
  return (
    <div aria-hidden="true" className="py-8 px-12 mx-auto max-w-6xl space-y-8">
      <div className="text-center sm:text-left">
        <Skeleton className="mx-auto h-9 w-64 sm:mx-0" />
        <Skeleton className="mx-auto mt-2 h-4 w-56 sm:mx-0" />
      </div>

      <Card>
        <CardHeader className="space-y-2">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full max-w-md" />
          <Skeleton className="h-9 w-32" />
        </CardContent>
      </Card>

      <div className="mx-auto max-w-6xl py-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-24">
          <div className="flex-none space-y-2 lg:w-[380px]">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
            <MemberListSkeleton rows={5} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProfileSkeleton() {
  return (
    <div aria-hidden="true" className="py-8 px-12 mx-auto max-w-6xl space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-9 w-56 max-w-full" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <Card className="p-6">
        <div className="flex items-center gap-4">
          <Skeleton className="size-20 shrink-0 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1].map((index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t pt-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-56 max-w-full" />
          </div>
          <Skeleton className="h-6 w-11 rounded-full" />
        </div>
      </Card>
    </div>
  )
}

export function OnboardingSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4"
    >
      <div className="w-full max-w-[450px] space-y-8">
        <div className="flex flex-col items-center space-y-3">
          <Skeleton className="mb-5 h-16 w-28" />
          <div className="space-y-2">
            <Skeleton className="mx-auto h-8 w-64 max-w-full" />
            <Skeleton className="mx-auto h-4 w-48" />
          </div>
        </div>
        <Card className="border-border bg-card">
          <CardHeader className="space-y-2">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-56 max-w-full" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export function AuthSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10"
    >
      <div className="w-full max-w-sm space-y-6">
        <Skeleton className="mx-auto h-16 w-32" />
        <Card className="space-y-5 p-6">
          <div className="space-y-2">
            <Skeleton className="mx-auto h-7 w-48" />
            <Skeleton className="mx-auto h-4 w-56 max-w-full" />
          </div>
          {[0, 1].map((index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
          <Skeleton className="h-10 w-full" />
        </Card>
      </div>
    </div>
  )
}

/** Static shell used by the root loading boundary, which has no app data yet. */
export function AppShellSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="flex h-screen bg-background">
      <div aria-hidden="true" className="flex h-full w-full">
        <aside className="hidden w-64 shrink-0 flex-col gap-6 border-r bg-sidebar p-4 md:flex">
          <Skeleton className="h-9 w-32" />
          <div className="space-y-3">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <Skeleton key={index} className="h-9 w-full" />
            ))}
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-16 shrink-0 items-center justify-between border-b px-6">
            <div className="flex items-center gap-3">
              <Skeleton className="size-8 md:hidden" />
              <Skeleton className="h-8 w-40" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-full" />
              <Skeleton className="size-8 rounded-full" />
            </div>
          </header>
          <main className="flex-1 overflow-hidden">
            <div className="space-y-8 py-8 px-6">
              <Skeleton className="h-9 w-64 max-w-full" />
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((index) => (
                  <Skeleton key={index} className="h-32 rounded-xl" />
                ))}
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <Skeleton className="h-64 rounded-xl" />
                <Skeleton className="h-64 rounded-xl lg:col-span-2" />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
