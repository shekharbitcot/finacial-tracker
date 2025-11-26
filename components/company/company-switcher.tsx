"use client"

import { Check, ChevronsUpDown, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { setCurrentCompany } from "@/lib/redux/slices/company-slice"
import { openModal } from "@/lib/redux/slices/ui-slice"
import { cn } from "@/lib/utils"
import { useState } from "react"

export function CompanySwitcher() {
  const [open, setOpen] = useState(false)
  const dispatch = useAppDispatch()
  const { companies = [], currentCompany } = useAppSelector((state) => state.company)

  const handleSelectCompany = (company: any) => {
    dispatch(setCurrentCompany(company))
    setOpen(false)
  }

  const handleCreateCompany = () => {
    setOpen(false)
    dispatch(openModal({ type: "createCompany" }))
  }

  const companiesList = Array.isArray(companies) ? companies : []

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label="Select a company"
          className="w-[200px] justify-between bg-transparent"
        >
          <span className="truncate">{currentCompany?.name || "Select company"}</span>
          <ChevronsUpDown className="ml-auto h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search company..." />
          <CommandList>
            <CommandEmpty>
              {companiesList.length === 0 ? "No companies yet. Create one to get started." : "No company found."}
            </CommandEmpty>
            {companiesList.length > 0 && (
              <CommandGroup heading="Companies">
                {companiesList.map((company) => (
                  <CommandItem key={company.id} onSelect={() => handleSelectCompany(company)} className="text-sm">
                    <Check
                      className={cn("mr-2 h-4 w-4", currentCompany?.id === company.id ? "opacity-100" : "opacity-0")}
                    />
                    <span className="truncate">{company.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{company.role}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            <CommandSeparator />
            <CommandGroup>
              <CommandItem onSelect={handleCreateCompany}>
                <Plus className="mr-2 h-4 w-4" />
                Create Company
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
