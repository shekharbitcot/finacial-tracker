import { requireAuth } from "@/lib/utils/route-guard"
import { PageHeader } from "@/components/common/layout/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function DashboardPage() {
  const user = await requireAuth()

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description={`Welcome back, ${user.email}`} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Coming Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">v1.0</p>
            <p className="text-xs text-muted-foreground">Foundation Complete</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
