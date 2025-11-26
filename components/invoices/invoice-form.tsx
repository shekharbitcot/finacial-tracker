"use client"
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { FormInput } from "@/components/common/form/form-input"
import { FormSelect } from "@/components/common/form/form-select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Plus, Trash2 } from "lucide-react"

const invoiceItemSchema = z.object({
  description: z.string().min(1, "Description required"),
  quantity: z.number().positive("Quantity must be positive"),
  rate: z.number().positive("Rate must be positive"),
  tax_rate: z.number().min(0).max(100, "Tax rate must be 0-100"),
})

const invoiceFormSchema = z.object({
  customer_id: z.string().min(1, "Customer required"),
  date: z.string().min(1, "Date required"),
  due_date: z.string().min(1, "Due date required"),
  notes: z.string().optional(),
  terms: z.string().optional(),
  items: z.array(invoiceItemSchema).min(1, "At least one item required"),
})

type InvoiceFormData = z.infer<typeof invoiceFormSchema>

interface InvoiceFormProps {
  customers: any[]
  onSubmit: (data: InvoiceFormData) => void
  isLoading?: boolean
  defaultValues?: Partial<InvoiceFormData>
}

export function InvoiceForm({ customers, onSubmit, isLoading = false, defaultValues }: InvoiceFormProps) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceFormSchema),
    defaultValues: defaultValues || {
      items: [{ description: "", quantity: 1, rate: 0, tax_rate: 0 }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  })

  const items = watch("items")
  const total = items.reduce((sum, item) => {
    const itemTotal = item.quantity * item.rate
    const taxAmount = (itemTotal * (item.tax_rate || 0)) / 100
    return sum + itemTotal + taxAmount
  }, 0)

  const customerOptions = customers.map((c) => ({
    value: c.id,
    label: c.name,
  }))

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card className="p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <FormSelect
              label="Customer"
              options={customerOptions}
              error={errors.customer_id?.message}
              {...register("customer_id")}
            />
          </div>
          <div>
            <FormInput label="Invoice Date" type="date" error={errors.date?.message} {...register("date")} />
          </div>
          <div>
            <FormInput label="Due Date" type="date" error={errors.due_date?.message} {...register("due_date")} />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4 font-semibold">Line Items</h3>
        <div className="space-y-4">
          {fields.map((field, index) => (
            <div key={field.id} className="grid gap-2 rounded border p-4 md:grid-cols-5">
              <div>
                <Label className="text-sm">Description</Label>
                <Input placeholder="Item description" {...register(`items.${index}.description`)} />
                {errors.items?.[index]?.description && (
                  <p className="text-xs text-destructive">{errors.items[index]?.description?.message}</p>
                )}
              </div>
              <div>
                <Label className="text-sm">Qty</Label>
                <Input
                  type="number"
                  placeholder="Qty"
                  {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                />
              </div>
              <div>
                <Label className="text-sm">Rate</Label>
                <Input type="number" placeholder="Rate" {...register(`items.${index}.rate`, { valueAsNumber: true })} />
              </div>
              <div>
                <Label className="text-sm">Tax %</Label>
                <Input
                  type="number"
                  placeholder="0"
                  {...register(`items.${index}.tax_rate`, { valueAsNumber: true })}
                />
              </div>
              <div className="flex items-end">
                <Button type="button" variant="destructive" size="sm" onClick={() => remove(index)} className="w-full">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => append({ description: "", quantity: 1, rate: 0, tax_rate: 0 })}
          className="mt-4 w-full"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </Card>

      <Card className="bg-muted p-6">
        <div className="flex justify-end">
          <div>
            <p className="text-sm text-muted-foreground">Total Amount</p>
            <p className="text-2xl font-bold">${total.toFixed(2)}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" placeholder="Invoice notes..." {...register("notes")} />
          </div>
          <div>
            <Label htmlFor="terms">Terms & Conditions</Label>
            <Textarea id="terms" placeholder="Payment terms..." {...register("terms")} />
          </div>
        </div>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Creating..." : "Create Invoice"}
        </Button>
      </div>
    </form>
  )
}
