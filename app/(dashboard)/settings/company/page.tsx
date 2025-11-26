import { CompanyProfile } from "@/components/company/company-profile"
import { PageHeader } from "@/components/common/layout/page-header"

export default function CompanySettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Company Settings" description="Manage your company profile and information" />
      <CompanyProfile />
    </div>
  )
}
