// API endpoint constants
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
  },

  // Companies
  COMPANIES: {
    LIST: "/companies",
    CREATE: "/companies",
    GET: (id: string) => `/companies/${id}`,
    UPDATE: (id: string) => `/companies/${id}`,
    DELETE: (id: string) => `/companies/${id}`,
  },

  // Invitations
  INVITATIONS: {
    LIST: "/invitations",
    CREATE: "/invitations",
    ACCEPT: (token: string) => `/invitations/${token}/accept`,
  },

  // Invoices
  INVOICES: {
    LIST: "/invoices",
    CREATE: "/invoices",
    GET: (id: string) => `/invoices/${id}`,
    UPDATE: (id: string) => `/invoices/${id}`,
    DELETE: (id: string) => `/invoices/${id}`,
    PDF: (id: string) => `/invoices/${id}/pdf`,
    SEND: (id: string) => `/invoices/${id}/send`,
  },

  // Recurring Invoices
  RECURRING_INVOICES: {
    LIST: "/invoices/recurring",
    CREATE: "/invoices/recurring",
    GET: (id: string) => `/invoices/recurring/${id}`,
    UPDATE: (id: string) => `/invoices/recurring/${id}`,
    DELETE: (id: string) => `/invoices/recurring/${id}`,
  },

  // Transactions (for future phases)
  TRANSACTIONS: {
    LIST: "/transactions",
    CREATE: "/transactions",
    GET: (id: string) => `/transactions/${id}`,
    UPDATE: (id: string) => `/transactions/${id}`,
    DELETE: (id: string) => `/transactions/${id}`,
  },

  // Customers
  CUSTOMERS: {
    LIST: "/customers",
    CREATE: "/customers",
    GET: (id: string) => `/customers/${id}`,
    UPDATE: (id: string) => `/customers/${id}`,
    DELETE: (id: string) => `/customers/${id}`,
  },

  // Inventory
  INVENTORY: {
    LIST: "/inventory",
    CREATE: "/inventory",
    GET: (id: string) => `/inventory/${id}`,
    UPDATE: (id: string) => `/inventory/${id}`,
    DELETE: (id: string) => `/inventory/${id}`,
    PURCHASE: "/inventory/purchases",
  },

  // Projects and Inventory Items
  PROJECTS: {
    LIST: "/projects",
    CREATE: "/projects",
    GET: (id: string) => `/projects/${id}`,
    UPDATE: (id: string) => `/projects/${id}`,
    DELETE: (id: string) => `/projects/${id}`,
    EXPENSES: (id: string) => `/projects/${id}/expenses`,
    ITEMS: (id: string) => `/projects/${id}/items`,
    TIME_ENTRIES: {
      LIST: (projectId: string) => `/projects/${projectId}/time`,
      CREATE: (projectId: string) => `/projects/${projectId}/time`,
      GET_COSTS: (projectId: string) => `/projects/${projectId}/costs`,
    },
  },

  // Reports
  REPORTS: {
    PROFIT_LOSS: "/reports/profit-loss",
    BALANCE_SHEET: "/reports/balance-sheet",
    CASH_FLOW: "/reports/cash-flow",
  },
} as const
