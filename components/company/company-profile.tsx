"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FormInput } from "@/components/common/form/form-input"
import { Spinner } from "@/components/common/loader/spinner"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { updateCompany } from "@/lib/redux/slices/company-slice"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { apiClient } from "@/lib/api/axios-config"
import { hasPermission } from "@/lib/utils/permissions"
import { PERMISSIONS } from "@/lib/constants/permissions"

const companyProfileSchema = z.object({
  name: z.string().min(1, "Company name is required").max(100, "Name is too long"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().optional(),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zip_code: z.string().optional(),
  country: z.string().optional(),
  tax_id: z.string().optional(),
})

type CompanyProfileData = z.infer<typeof companyProfileSchema>

export function CompanyProfile() {
  const [loading, setLoading] = useState(false)
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { currentCompany } = useAppSelector((state) => state.company)

  const canUpdate = currentCompany?.role ? hasPermission(currentCompany.role as any, PERMISSIONS.COMPANY_UPDATE) : false

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CompanyProfileData>({
    resolver: zodResolver(companyProfileSchema),
  })

  useEffect(() => {
    if (currentCompany) {
      reset({
        name: currentCompany.name,
        email: currentCompany.email || "",
        phone: currentCompany.phone || "",
        website: currentCompany.website || "",
        address: currentCompany.address || "",
        city: currentCompany.city || "",
        state: currentCompany.state || "",
        zip_code: currentCompany.zip_code || "",
        country: currentCompany.country || "",
        tax_id: currentCompany.tax_id || "",
      })
    }
  }, [currentCompany, reset])

  const onSubmit = async (data: CompanyProfileData) => {
    if (!currentCompany) return

    setLoading(true)
    try {
      const response = await apiClient.put(`/api/companies/${currentCompany.id}`, data)
      dispatch(updateCompany(response.data))
      showSuccess("Company profile updated successfully")
    } catch (error: any) {
      showError(error.response?.data?.message || "Failed to update company profile")
    } finally {
      setLoading(false)
    }
  }

  if (!currentCompany) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <p className="text-muted-foreground">No company selected</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Company Profile</CardTitle>
        <CardDescription>Manage your company information and settings</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FormInput
            label="Company Name"
            required
            disabled={!canUpdate}
            error={errors.name?.message}
            {...register("name")}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <FormInput
              label="Email"
              type="email"
              disabled={!canUpdate}
              error={errors.email?.message}
              {...register("email")}
            />
            <FormInput
              label="Phone"
              type="tel"
              disabled={!canUpdate}
              error={errors.phone?.message}
              {...register("phone")}
            />
          </div>

          <FormInput
            label="Website"
            type="url"
            placeholder="https://example.com"
            disabled={!canUpdate}
            error={errors.website?.message}
            {...register("website")}
          />

          <FormInput label="Address" disabled={!canUpdate} error={errors.address?.message} {...register("address")} />

          <div className="grid gap-4 md:grid-cols-3">
            <FormInput label="City" disabled={!canUpdate} error={errors.city?.message} {...register("city")} />
            <FormInput label="State" disabled={!canUpdate} error={errors.state?.message} {...register("state")} />
            <FormInput
              label="Zip Code"
              disabled={!canUpdate}
              error={errors.zip_code?.message}
              {...register("zip_code")}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <FormInput label="Country" disabled={!canUpdate} error={errors.country?.message} {...register("country")} />
            <FormInput
              label="Tax ID"
              placeholder="EIN or VAT number"
              disabled={!canUpdate}
              error={errors.tax_id?.message}
              {...register("tax_id")}
            />
          </div>

          {canUpdate && (
            <div className="flex justify-end">
              <Button type="submit" disabled={loading}>
                {loading && <Spinner size="sm" className="mr-2" />}
                Save Changes
              </Button>
            </div>
          )}

          {!canUpdate && (
            <div className="rounded-md bg-muted p-3 text-sm text-muted-foreground">
              You don't have permission to update company information. Contact an admin or owner.
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
