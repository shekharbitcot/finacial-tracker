import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

async function seedDummyData() {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        },
      },
    },
  )

  const today = new Date() // Declare today variable

  try {
    // Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      console.log("[v0] No authenticated user found")
      return
    }

    // Get or create company
    const { data: companies } = await supabase.from("companies").select("*").limit(1)

    let companyId: string
    if (companies && companies.length > 0) {
      companyId = companies[0].id
      console.log("[v0] Using existing company:", companyId)
    } else {
      const { data: newCompany } = await supabase.from("companies").insert([
        {
          name: "Demo Company",
          slug: "demo-company",
          logo_url: null,
          address: "123 Business St, Suite 100, New York, NY 10001",
          tax_id: "12-3456789",
          created_by: user.id,
        },
      ])
      if (!newCompany || newCompany.length === 0) throw new Error("Failed to create company")
      companyId = newCompany[0].id
      console.log("[v0] Created new company:", companyId)
    }

    // Seed categories
    const { data: existingCategories } = await supabase.from("categories").select("*").eq("company_id", companyId)
    if (!existingCategories || existingCategories.length === 0) {
      await supabase.from("categories").insert([
        { company_id: companyId, name: "Sales", type: "income", color: "#10B981" },
        { company_id: companyId, name: "Freelance", type: "income", color: "#3B82F6" },
        { company_id: companyId, name: "Office Supplies", type: "expense", color: "#F59E0B" },
        { company_id: companyId, name: "Utilities", type: "expense", color: "#EF4444" },
        { company_id: companyId, name: "Travel", type: "expense", color: "#8B5CF6" },
      ])
      console.log("[v0] Seeded categories")
    }

    // Seed tags
    const { data: existingTags } = await supabase.from("tags").select("*").eq("company_id", companyId)
    if (!existingTags || existingTags.length === 0) {
      await supabase.from("tags").insert([
        { company_id: companyId, name: "Urgent", color: "#EF4444" },
        { company_id: companyId, name: "Recurring", color: "#3B82F6" },
        { company_id: companyId, name: "Client A", color: "#10B981" },
      ])
      console.log("[v0] Seeded tags")
    }

    // Seed customers
    const { data: existingCustomers } = await supabase.from("customers").select("*").eq("company_id", companyId)
    if (!existingCustomers || existingCustomers.length === 0) {
      await supabase.from("customers").insert([
        {
          company_id: companyId,
          name: "Acme Corporation",
          email: "contact@acme.com",
          phone: "(555) 123-4567",
          address: "456 Corporate Blvd, Chicago, IL 60601",
        },
        {
          company_id: companyId,
          name: "Tech Startup Inc",
          email: "hello@techstartup.com",
          phone: "(555) 234-5678",
          address: "789 Innovation Dr, San Francisco, CA 94105",
        },
        {
          company_id: companyId,
          name: "Global Services Ltd",
          email: "sales@globalservices.com",
          phone: "(555) 345-6789",
          address: "321 Enterprise Way, Austin, TX 78701",
        },
      ])
      console.log("[v0] Seeded customers")
    }

    // Seed transactions
    const { data: existingTransactions } = await supabase
      .from("transactions")
      .select("*")
      .eq("company_id", companyId)
      .limit(1)
    if (!existingTransactions || existingTransactions.length === 0) {
      const dates = [
        new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000),
        new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000),
        new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
        today,
      ]

      await supabase.from("transactions").insert([
        {
          company_id: companyId,
          type: "income",
          amount: 5000,
          date: dates[0].toISOString(),
          vendor: "Client Project Payment",
          notes: "Website development project",
        },
        {
          company_id: companyId,
          type: "expense",
          amount: 150.5,
          date: dates[1].toISOString(),
          vendor: "Amazon",
          notes: "Office supplies",
        },
        {
          company_id: companyId,
          type: "income",
          amount: 2500,
          date: dates[2].toISOString(),
          vendor: "Consulting Project",
          notes: "Monthly retainer",
        },
        {
          company_id: companyId,
          type: "expense",
          amount: 1200,
          date: dates[3].toISOString(),
          vendor: "Utility Company",
          notes: "Monthly utilities",
        },
      ])
      console.log("[v0] Seeded transactions")
    }

    // Seed inventory
    const { data: existingInventory } = await supabase.from("inventory_items").select("*").eq("company_id", companyId)
    if (!existingInventory || existingInventory.length === 0) {
      await supabase.from("inventory_items").insert([
        {
          company_id: companyId,
          sku: "PROD-001",
          name: "Professional Services Package",
          description: "Standard consulting package",
          cost: 500,
          stock_quantity: 10,
          low_stock_threshold: 2,
        },
        {
          company_id: companyId,
          sku: "PROD-002",
          name: "Software License",
          description: "Annual software license",
          cost: 300,
          stock_quantity: 5,
          low_stock_threshold: 1,
        },
      ])
      console.log("[v0] Seeded inventory")
    }

    // Seed projects
    const { data: existingProjects } = await supabase.from("projects").select("*").eq("company_id", companyId)
    if (!existingProjects || existingProjects.length === 0) {
      const startDate = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
      const endDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)

      await supabase.from("projects").insert([
        {
          company_id: companyId,
          name: "Website Redesign",
          description: "Complete website redesign and modernization",
          status: "active",
          budget: 15000,
          start_date: startDate.toISOString(),
          end_date: endDate.toISOString(),
        },
        {
          company_id: companyId,
          name: "Mobile App Development",
          description: "Native iOS and Android app development",
          status: "planning",
          budget: 25000,
          start_date: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(),
          end_date: new Date(today.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ])
      console.log("[v0] Seeded projects")
    }

    console.log("[v0] Seed data completed successfully!")
  } catch (error) {
    console.error("[v0] Error seeding data:", error)
  }
}

seedDummyData()
