"use client"

import { useState } from "react"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { createProject, updateProject } from "@/lib/redux/slices/project-slice"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useSnackbar } from "@/lib/hooks/use-snackbar"
import type { Project } from "@/lib/redux/slices/project-slice"

interface ProjectFormModalProps {
  isOpen: boolean
  onClose: () => void
  editingProject?: Project
}

export function ProjectFormModal({ isOpen, onClose, editingProject }: ProjectFormModalProps) {
  const dispatch = useAppDispatch()
  const { showSuccess, showError } = useSnackbar()
  const { loading } = useAppSelector((state) => state.projects)

  const [formData, setFormData] = useState({
    name: editingProject?.name || "",
    description: editingProject?.description || "",
    status: editingProject?.status || "Planning",
    budget: editingProject?.budget || "",
    start_date: editingProject?.start_date || "",
    end_date: editingProject?.end_date || "",
  })

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      showError("Project name is required")
      return
    }

    try {
      if (editingProject) {
        await dispatch(
          updateProject({
            id: editingProject.id,
            data: { ...formData, budget: formData.budget ? Number.parseFloat(formData.budget as string) : undefined },
          }) as any,
        )
        showSuccess("Project updated successfully")
      } else {
        await dispatch(
          createProject({
            ...formData,
            budget: formData.budget ? Number.parseFloat(formData.budget as string) : undefined,
          }) as any,
        )
        showSuccess("Project created successfully")
      }
      onClose()
    } catch (error) {
      showError("Failed to save project")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editingProject ? "Edit Project" : "Create Project"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Project Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Textarea
            placeholder="Project Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as any })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Planning">Planning</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="On Hold">On Hold</SelectItem>
            </SelectContent>
          </Select>
          <Input
            type="number"
            placeholder="Budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          />
          <Input
            type="date"
            value={formData.start_date}
            onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
          />
          <Input
            type="date"
            value={formData.end_date}
            onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
          />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
