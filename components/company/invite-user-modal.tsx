"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { FormModal } from "@/components/common/modal/form-modal"
import { FormInput } from "@/components/common/form/form-input"
import { FormSelect } from "@/components/common/form/form-select"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { closeModal } from "@/lib/redux/slices/ui-slice"
import { addInvitation } from "@/lib/redux/slices/company-slice"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { apiClient } from "@/lib/api/axios-config"

const invitationSchema = z.object({
  email: z.string().email("Invalid email address"),
  role: z.enum(["admin", "member", "viewer"], {
    required_error: "Please select a role",
  }),
})

type InvitationFormData = z.infer<typeof invitationSchema>

const roleOptions = [
  { value: "admin", label: "Admin - Full access except deleting company" },
  { value: "member", label: "Member - Can create and edit transactions & invoices" },
  { value: "viewer", label: "Viewer - Read-only access" },
]

export function InviteUserModal() {
  const [loading, setLoading] = useState(false)
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { modal } = useAppSelector((state) => state.ui)
  const { currentCompany } = useAppSelector((state) => state.company)
  const isOpen = modal.isOpen && modal.type === "inviteUser"

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InvitationFormData>({
    resolver: zodResolver(invitationSchema),
    defaultValues: {
      role: "member",
    },
  })

  const handleClose = () => {
    dispatch(closeModal())
    reset()
  }

  const onSubmit = async (data: InvitationFormData) => {
    if (!currentCompany) {
      showError("No company selected")
      return
    }

    setLoading(true)
    try {
      const response = await apiClient.post(`/api/companies/${currentCompany.id}/invitations`, data)
      dispatch(addInvitation(response.data))
      showSuccess(`Invitation sent to ${data.email}`)
      handleClose()
    } catch (error: any) {
      showError(error.response?.data?.message || "Failed to send invitation")
    } finally {
      setLoading(false)
    }
  }

  return (
    <FormModal
      open={isOpen}
      title="Invite Team Member"
      onSubmit={handleSubmit(onSubmit)}
      onCancel={handleClose}
      loading={loading}
    >
      <div className="space-y-4">
        <FormInput
          label="Email Address"
          type="email"
          placeholder="colleague@example.com"
          required
          error={errors.email?.message}
          {...register("email")}
        />

        <FormSelect label="Role" options={roleOptions} required error={errors.role?.message} {...register("role")} />

        <div className="rounded-md bg-muted p-3 text-sm text-muted-foreground">
          The invitation will be sent via email and will expire in 7 days.
        </div>
      </div>
    </FormModal>
  )
}
