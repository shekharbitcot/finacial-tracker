"use client"

import type React from "react"

import { useState } from "react"
import { useAppDispatch } from "@/lib/redux/hooks"
import { addTimeEntry } from "@/lib/redux/slices/time-entry-slice"
import { BaseModal } from "@/components/common/modal/base-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface TimeEntryModalProps {
  projectId: string
  isOpen: boolean
  onClose: () => void
}

export function TimeEntryModal({ projectId, isOpen, onClose }: TimeEntryModalProps) {
  const dispatch = useAppDispatch()
  const [formData, setFormData] = useState({
    hours: "",
    rate: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.hours || !formData.rate) return

    await dispatch(
      addTimeEntry({
        projectId,
        hours: Number.parseFloat(formData.hours),
        rate: Number.parseFloat(formData.rate),
        date: formData.date,
        notes: formData.notes,
      }) as any,
    )

    setFormData({ hours: "", rate: "", date: new Date().toISOString().split("T")[0], notes: "" })
    onClose()
  }

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Add Time Entry">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>Date</Label>
          <Input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Hours</Label>
          <Input
            type="number"
            step="0.5"
            placeholder="8.5"
            value={formData.hours}
            onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Rate (per hour)</Label>
          <Input
            type="number"
            step="0.01"
            placeholder="50.00"
            value={formData.rate}
            onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Notes</Label>
          <Input
            placeholder="Work description..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />
        </div>
        <div className="flex gap-2">
          <Button type="submit">Add Entry</Button>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </BaseModal>
  )
}
