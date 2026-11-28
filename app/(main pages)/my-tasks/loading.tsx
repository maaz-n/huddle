import { AppLayout } from "@/components/app-layout"
import { MyTasksSkeleton } from "@/components/skeletons/page-skeletons"

export default function Loading() {
  return (
    <AppLayout>
      <MyTasksSkeleton />
    </AppLayout>
  )
}
