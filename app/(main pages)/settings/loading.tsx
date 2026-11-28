import { AppLayout } from "@/components/app-layout"
import { SettingsSkeleton } from "@/components/skeletons/page-skeletons"

export default function Loading() {
  return (
    <AppLayout>
      <SettingsSkeleton />
    </AppLayout>
  )
}
