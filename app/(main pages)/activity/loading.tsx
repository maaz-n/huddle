import { AppLayout } from "@/components/app-layout"
import { ActivitySkeleton } from "@/components/skeletons/page-skeletons"

export default function Loading() {
  return (
    <AppLayout>
      <ActivitySkeleton />
    </AppLayout>
  )
}
