import { configureStore } from "@reduxjs/toolkit"
import { combineReducers } from "@reduxjs/toolkit"
import authReducer from "./slices/auth-slice"
import uiReducer from "./slices/ui-slice"
import appReducer from "./slices/app-slice"
import companyReducer from "./slices/company-slice"
import transactionReducer from "./slices/transaction-slice"
import categoryReducer from "./slices/category-slice"
import tagReducer from "./slices/tag-slice"
import customerReducer from "./slices/customer-slice"
import invoiceReducer from "./slices/invoice-slice"
import paymentReducer from "./slices/payment-slice"
import recurringInvoiceReducer from "./slices/recurring-invoice-slice"
import inventoryReducer from "./slices/inventory-slice"
import projectReducer from "./slices/project-slice"
import timeEntryReducer from "./slices/time-entry-slice"
import reportReducer from "./slices/report-slice"

const rootReducer = combineReducers({
  auth: authReducer,
  ui: uiReducer,
  app: appReducer,
  company: companyReducer,
  transactions: transactionReducer,
  categories: categoryReducer,
  tags: tagReducer,
  customers: customerReducer,
  invoices: invoiceReducer,
  payments: paymentReducer,
  recurringInvoices: recurringInvoiceReducer,
  inventory: inventoryReducer,
  projects: projectReducer,
  timeEntries: timeEntryReducer,
  reports: reportReducer,
})

export const store = configureStore({
  reducer: rootReducer,
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
