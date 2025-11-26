"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { FormModal } from "@/components/common/modal/form-modal"
import { FormInput } from "@/components/common/form/form-input"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { closeModal } from "@/lib/redux/slices/ui-slice"
import { addCompany } from "@/lib/redux/slices/company-slice"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { apiClient } from "@/lib/api/axios-config"

const companySchema = z.object({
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

type CompanyFormData = z.infer<typeof companySchema>

export function CreateCompanyModal() {
  const [loading, setLoading] = useState(false)
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { modal } = useAppSelector((state) => state.ui)
  const isOpen = modal.isOpen && modal.type === "createCompany"

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CompanyFormData>({
    resolver: zodResolver(companySchema),
  })

  const handleClose = () => {
    dispatch(closeModal())
    reset()
  }

  const onSubmit = async (data: CompanyFormData) => {
    setLoading(true)
    try {
      const response = await apiClient.post("/api/companies", data)
      dispatch(addCompany(response.data))
      showSuccess("Company created successfully")
      handleClose()
    } catch (error: any) {
      showError(error.response?.data?.message || "Failed to create company")
    } finally {
      setLoading(false)
    }
  }

  return (
    <FormModal
      open={isOpen}
      title="Create New Company"
      onSubmit={handleSubmit(onSubmit)}
      onCancel={handleClose}
      loading={loading}
      size="lg"
    >
      <div className="space-y-4">
        <FormInput label="Company Name" required error={errors.name?.message} {...register("name")} />

        <div className="grid grid-cols-2 gap-4">
          <FormInput label="Email" type="email" error={errors.email?.message} {...register("email")} />
          <FormInput label="Phone" type="tel" error={errors.phone?.message} {...register("phone")} />
        </div>

        <FormInput
          label="Website"
          type="url"
          placeholder="https://example.com"
          error={errors.website?.message}
          {...register("website")}
        />

        <FormInput label="Address" error={errors.address?.message} {...register("address")} />

        <div className="grid grid-cols-3 gap-4">
          <FormInput label="City" error={errors.city?.message} {...register("city")} />
          <FormInput label="State" error={errors.state?.message} {...register("state")} />
          <FormInput label="Zip Code" error={errors.zip_code?.message} {...register("zip_code")} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormInput label="Country" error={errors.country?.message} {...register("country")} />
          <FormInput
            label="Tax ID"
            placeholder="EIN or VAT number"
            error={errors.tax_id?.message}
            {...register("tax_id")}
          />
        </div>
      </div>
    </FormModal>
  )
}
