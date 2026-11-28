import { AppLayout } from "@/components/app-layout"
import { TasksSkeleton } from "@/components/skeletons/page-skeletons"

export default function Loading() {
  return (
    <AppLayout>
      <TasksSkeleton />
    </AppLayout>
  )
}
