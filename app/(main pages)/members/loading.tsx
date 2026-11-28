import { AppLayout } from "@/components/app-layout"
import { MembersSkeleton } from "@/components/skeletons/page-skeletons"

export default function Loading() {
  return (
    <AppLayout>
      <MembersSkeleton />
    </AppLayout>
  )
}
