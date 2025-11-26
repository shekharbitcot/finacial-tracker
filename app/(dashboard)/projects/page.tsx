"use client"

import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { fetchProjects, deleteProject } from "@/lib/redux/slices/project-slice"
import { PageHeader } from "@/components/common/page-header"
import { DataTable } from "@/components/common/table/data-table"
import { Button } from "@/components/ui/button"
import { ProjectFormModal } from "@/components/projects/project-form-modal"
import { ConfirmModal } from "@/components/common/modal/confirm-modal"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import type { Project } from "@/lib/redux/slices/project-slice"

export default function ProjectsPage() {
  const dispatch = useAppDispatch()
  const { projects, loading, pagination } = useAppSelector((state) => state.projects)
  const { showSuccess, showError } = useSnackbar()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | undefined>()
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; projectId: string | null }>({
    isOpen: false,
    projectId: null,
  })

  useEffect(() => {
    dispatch(fetchProjects() as any)
  }, [dispatch])

  const handleEdit = (project: Project) => {
    setEditingProject(project)
    setIsFormOpen(true)
  }

  const handleDelete = async () => {
    if (deleteConfirm.projectId) {
      try {
        await dispatch(deleteProject(deleteConfirm.projectId) as any)
        showSuccess("Project deleted successfully")
        setDeleteConfirm({ isOpen: false, projectId: null })
      } catch (error) {
        showError("Failed to delete project")
      }
    }
  }

  const columns = [
    { key: "name", label: "Project Name", width: "20%" },
    { key: "status", label: "Status", width: "15%" },
    { key: "budget", label: "Budget", width: "15%", render: (value: number) => `$${value?.toFixed(2) || "0.00"}` },
    { key: "start_date", label: "Start Date", width: "15%" },
    { key: "end_date", label: "End Date", width: "15%" },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Manage your projects and track expenses"
        action={<Button onClick={() => setIsFormOpen(true)}>Create Project</Button>}
      />

      <DataTable
        columns={columns}
        data={projects}
        loading={loading}
        onEdit={(project) => handleEdit(project as Project)}
        onDelete={(project) => setDeleteConfirm({ isOpen: true, projectId: (project as Project).id })}
        onRowClick={(project) => {
          // Optional: Navigate to project detail page
        }}
      />

      <ProjectFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false)
          setEditingProject(undefined)
        }}
        editingProject={editingProject}
      />

      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        title="Delete Project"
        description="Are you sure you want to delete this project? This action cannot be undone."
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, projectId: null })}
      />
    </div>
  )
}
