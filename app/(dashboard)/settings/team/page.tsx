"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/common/layout/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/common/table/data-table"
import { Badge } from "@/components/ui/badge"
import { UserPlus, MoreVertical, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { openModal } from "@/lib/redux/slices/ui-slice"
import { setTeamMembers, setInvitations, removeTeamMember, removeInvitation } from "@/lib/redux/slices/company-slice"
import { apiClient } from "@/lib/api/axios-config"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import { hasPermission } from "@/lib/utils/permissions"
import { PERMISSIONS } from "@/lib/constants/permissions"
import { ConfirmModal } from "@/components/common/modal/confirm-modal"

export default function TeamSettingsPage() {
  const [loading, setLoading] = useState(true)
  const [deleteTarget, setDeleteTarget] = useState<{ type: "member" | "invitation"; id: string } | null>(null)
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { currentCompany, teamMembers, invitations } = useAppSelector((state) => state.company)
  const { user } = useAppSelector((state) => state.auth)

  const canInvite = currentCompany?.role ? hasPermission(currentCompany.role as any, PERMISSIONS.USER_INVITE) : false
  const canRemove = currentCompany?.role ? hasPermission(currentCompany.role as any, PERMISSIONS.USER_REMOVE) : false

  useEffect(() => {
    if (currentCompany) {
      fetchTeamData()
    }
  }, [currentCompany])

  const fetchTeamData = async () => {
    if (!currentCompany) return

    setLoading(true)
    try {
      const [membersRes, invitationsRes] = await Promise.all([
        apiClient.get(`/api/companies/${currentCompany.id}/team`),
        apiClient.get(`/api/companies/${currentCompany.id}/invitations`),
      ])

      dispatch(setTeamMembers(membersRes.data))
      dispatch(setInvitations(invitationsRes.data))
    } catch (error) {
      showError("Failed to load team data")
    } finally {
      setLoading(false)
    }
  }

  const handleInviteUser = () => {
    dispatch(openModal({ type: "inviteUser" }))
  }

  const handleDeleteMember = async () => {
    if (!deleteTarget || deleteTarget.type !== "member") return

    try {
      await apiClient.delete(`/api/companies/${currentCompany?.id}/team/${deleteTarget.id}`)
      dispatch(removeTeamMember(deleteTarget.id))
      showSuccess("Team member removed successfully")
      setDeleteTarget(null)
    } catch (error: any) {
      showError(error.response?.data?.message || "Failed to remove team member")
    }
  }

  const handleDeleteInvitation = async () => {
    if (!deleteTarget || deleteTarget.type !== "invitation") return

    try {
      await apiClient.delete(`/api/companies/${currentCompany?.id}/invitations/${deleteTarget.id}`)
      dispatch(removeInvitation(deleteTarget.id))
      showSuccess("Invitation cancelled successfully")
      setDeleteTarget(null)
    } catch (error: any) {
      showError(error.response?.data?.message || "Failed to cancel invitation")
    }
  }

  const memberColumns = [
    {
      key: "email",
      label: "Email",
      sortable: true,
    },
    {
      key: "role",
      label: "Role",
      render: (value: string) => (
        <Badge variant={value === "owner" ? "default" : "secondary"} className="capitalize">
          {value}
        </Badge>
      ),
    },
    {
      key: "created_at",
      label: "Joined",
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      key: "actions",
      label: "",
      render: (_: any, row: any) => {
        if (row.user_id === user?.id || row.role === "owner" || !canRemove) {
          return null
        }
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => setDeleteTarget({ type: "member", id: row.id })}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Remove
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const invitationColumns = [
    {
      key: "email",
      label: "Email",
      sortable: true,
    },
    {
      key: "role",
      label: "Role",
      render: (value: string) => (
        <Badge variant="outline" className="capitalize">
          {value}
        </Badge>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => (
        <Badge
          variant={value === "pending" ? "secondary" : value === "accepted" ? "default" : "destructive"}
          className="capitalize"
        >
          {value}
        </Badge>
      ),
    },
    {
      key: "created_at",
      label: "Sent",
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      key: "actions",
      label: "",
      render: (_: any, row: any) => {
        if (row.status !== "pending" || !canRemove) {
          return null
        }
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => setDeleteTarget({ type: "invitation", id: row.id })}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Cancel
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team Management"
        description="Manage team members and invitations"
        action={
          canInvite ? (
            <Button onClick={handleInviteUser}>
              <UserPlus className="mr-2 h-4 w-4" />
              Invite Member
            </Button>
          ) : undefined
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>People who have access to this company</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={memberColumns} data={teamMembers} loading={loading} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pending Invitations</CardTitle>
          <CardDescription>Invitations that have been sent but not yet accepted</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={invitationColumns}
            data={invitations.filter((i) => i.status === "pending")}
            loading={loading}
            emptyMessage="No pending invitations"
          />
        </CardContent>
      </Card>

      <ConfirmModal
        open={deleteTarget?.type === "member"}
        title="Remove Team Member"
        message="Are you sure you want to remove this team member? They will lose access to the company immediately."
        onConfirm={handleDeleteMember}
        onCancel={() => setDeleteTarget(null)}
        variant="danger"
      />

      <ConfirmModal
        open={deleteTarget?.type === "invitation"}
        title="Cancel Invitation"
        message="Are you sure you want to cancel this invitation?"
        onConfirm={handleDeleteInvitation}
        onCancel={() => setDeleteTarget(null)}
        variant="warning"
      />
    </div>
  )
}
