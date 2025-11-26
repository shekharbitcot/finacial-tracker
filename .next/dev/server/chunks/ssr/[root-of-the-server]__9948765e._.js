module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/lib/redux/slices/auth-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "logout",
    ()=>logout,
    "setCompanies",
    ()=>setCompanies,
    "setCurrentCompany",
    ()=>setCurrentCompany,
    "setLoading",
    ()=>setLoading,
    "setUser",
    ()=>setUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
;
const initialState = {
    user: null,
    companies: [],
    currentCompanyId: null,
    isAuthenticated: false,
    isLoading: true
};
const authSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action)=>{
            state.user = action.payload;
            state.isAuthenticated = !!action.payload;
            state.isLoading = false;
        },
        setCompanies: (state, action)=>{
            state.companies = action.payload;
            // Set first company as default if no current company
            if (action.payload.length > 0 && !state.currentCompanyId) {
                state.currentCompanyId = action.payload[0].id;
            }
        },
        setCurrentCompany: (state, action)=>{
            state.currentCompanyId = action.payload;
        },
        logout: (state)=>{
            state.user = null;
            state.companies = [];
            state.currentCompanyId = null;
            state.isAuthenticated = false;
            state.isLoading = false;
        },
        setLoading: (state, action)=>{
            state.isLoading = action.payload;
        }
    }
});
const { setUser, setCompanies, setCurrentCompany, logout, setLoading } = authSlice.actions;
const __TURBOPACK__default__export__ = authSlice.reducer;
}),
"[project]/lib/redux/slices/ui-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "closeModal",
    ()=>closeModal,
    "default",
    ()=>__TURBOPACK__default__export__,
    "hideLoader",
    ()=>hideLoader,
    "openModal",
    ()=>openModal,
    "setSidebarOpen",
    ()=>setSidebarOpen,
    "showLoader",
    ()=>showLoader,
    "toggleSidebar",
    ()=>toggleSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
;
const initialState = {
    modal: {
        isOpen: false,
        type: null,
        data: null
    },
    loader: {
        global: false
    },
    sidebarOpen: true
};
const uiSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "ui",
    initialState,
    reducers: {
        openModal: (state, action)=>{
            state.modal.isOpen = true;
            state.modal.type = action.payload.type;
            state.modal.data = action.payload.data || null;
        },
        closeModal: (state)=>{
            state.modal.isOpen = false;
            state.modal.type = null;
            state.modal.data = null;
        },
        showLoader: (state, action)=>{
            const key = action.payload || "global";
            state.loader[key] = true;
        },
        hideLoader: (state, action)=>{
            const key = action.payload || "global";
            state.loader[key] = false;
        },
        toggleSidebar: (state)=>{
            state.sidebarOpen = !state.sidebarOpen;
        },
        setSidebarOpen: (state, action)=>{
            state.sidebarOpen = action.payload;
        }
    }
});
const { openModal, closeModal, showLoader, hideLoader, toggleSidebar, setSidebarOpen } = uiSlice.actions;
const __TURBOPACK__default__export__ = uiSlice.reducer;
}),
"[project]/lib/redux/slices/app-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setCurrency",
    ()=>setCurrency,
    "setDateFormat",
    ()=>setDateFormat,
    "setTheme",
    ()=>setTheme,
    "setTimezone",
    ()=>setTimezone
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
;
const initialState = {
    theme: "system",
    currency: "USD",
    dateFormat: "MM/DD/YYYY",
    timezone: "UTC"
};
const appSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "app",
    initialState,
    reducers: {
        setTheme: (state, action)=>{
            state.theme = action.payload;
        },
        setCurrency: (state, action)=>{
            state.currency = action.payload;
        },
        setDateFormat: (state, action)=>{
            state.dateFormat = action.payload;
        },
        setTimezone: (state, action)=>{
            state.timezone = action.payload;
        }
    }
});
const { setTheme, setCurrency, setDateFormat, setTimezone } = appSlice.actions;
const __TURBOPACK__default__export__ = appSlice.reducer;
}),
"[project]/lib/redux/slices/company-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addCompany",
    ()=>addCompany,
    "addInvitation",
    ()=>addInvitation,
    "addTeamMember",
    ()=>addTeamMember,
    "clearCompanyState",
    ()=>clearCompanyState,
    "default",
    ()=>__TURBOPACK__default__export__,
    "removeCompany",
    ()=>removeCompany,
    "removeInvitation",
    ()=>removeInvitation,
    "removeTeamMember",
    ()=>removeTeamMember,
    "setCompanies",
    ()=>setCompanies,
    "setCurrentCompany",
    ()=>setCurrentCompany,
    "setError",
    ()=>setError,
    "setInvitations",
    ()=>setInvitations,
    "setLoading",
    ()=>setLoading,
    "setTeamMembers",
    ()=>setTeamMembers,
    "updateCompany",
    ()=>updateCompany,
    "updateInvitationStatus",
    ()=>updateInvitationStatus,
    "updateTeamMemberRole",
    ()=>updateTeamMemberRole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
;
const initialState = {
    companies: [],
    currentCompany: null,
    teamMembers: [],
    invitations: [],
    isLoading: false,
    error: null
};
const companySlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "company",
    initialState,
    reducers: {
        setCompanies: (state, action)=>{
            state.companies = action.payload;
            // Set first company as current if none selected
            if (action.payload.length > 0 && !state.currentCompany) {
                state.currentCompany = action.payload[0];
            }
        },
        setCurrentCompany: (state, action)=>{
            state.currentCompany = action.payload;
        },
        addCompany: (state, action)=>{
            state.companies.push(action.payload);
            // Set as current if it's the first company
            if (state.companies.length === 1) {
                state.currentCompany = action.payload;
            }
        },
        updateCompany: (state, action)=>{
            const index = state.companies.findIndex((c)=>c.id === action.payload.id);
            if (index !== -1) {
                state.companies[index] = action.payload;
            }
            if (state.currentCompany?.id === action.payload.id) {
                state.currentCompany = action.payload;
            }
        },
        removeCompany: (state, action)=>{
            state.companies = state.companies.filter((c)=>c.id !== action.payload);
            if (state.currentCompany?.id === action.payload) {
                state.currentCompany = state.companies[0] || null;
            }
        },
        setTeamMembers: (state, action)=>{
            state.teamMembers = action.payload;
        },
        addTeamMember: (state, action)=>{
            state.teamMembers.push(action.payload);
        },
        removeTeamMember: (state, action)=>{
            state.teamMembers = state.teamMembers.filter((m)=>m.id !== action.payload);
        },
        updateTeamMemberRole: (state, action)=>{
            const member = state.teamMembers.find((m)=>m.id === action.payload.id);
            if (member) {
                member.role = action.payload.role;
            }
        },
        setInvitations: (state, action)=>{
            state.invitations = action.payload;
        },
        addInvitation: (state, action)=>{
            state.invitations.push(action.payload);
        },
        removeInvitation: (state, action)=>{
            state.invitations = state.invitations.filter((i)=>i.id !== action.payload);
        },
        updateInvitationStatus: (state, action)=>{
            const invitation = state.invitations.find((i)=>i.id === action.payload.id);
            if (invitation) {
                invitation.status = action.payload.status;
            }
        },
        setLoading: (state, action)=>{
            state.isLoading = action.payload;
        },
        setError: (state, action)=>{
            state.error = action.payload;
        },
        clearCompanyState: (state)=>{
            state.companies = [];
            state.currentCompany = null;
            state.teamMembers = [];
            state.invitations = [];
            state.error = null;
        }
    }
});
const { setCompanies, setCurrentCompany, addCompany, updateCompany, removeCompany, setTeamMembers, addTeamMember, removeTeamMember, updateTeamMemberRole, setInvitations, addInvitation, removeInvitation, updateInvitationStatus, setLoading, setError, clearCompanyState } = companySlice.actions;
const __TURBOPACK__default__export__ = companySlice.reducer;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[externals]/assert [external] (assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),
"[externals]/tty [external] (tty, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "apiClient",
    ()=>apiClient,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
;
// Create axios instance with base configuration
const axiosInstance = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "",
    timeout: 30000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
    }
});
const apiClient = axiosInstance;
const __TURBOPACK__default__export__ = axiosInstance;
}),
"[project]/lib/api/endpoints.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// API endpoint constants
__turbopack_context__.s([
    "API_ENDPOINTS",
    ()=>API_ENDPOINTS
]);
const API_ENDPOINTS = {
    // Auth
    AUTH: {
        LOGIN: "/auth/login",
        REGISTER: "/auth/register",
        LOGOUT: "/auth/logout",
        ME: "/auth/me"
    },
    // Companies
    COMPANIES: {
        LIST: "/companies",
        CREATE: "/companies",
        GET: (id)=>`/companies/${id}`,
        UPDATE: (id)=>`/companies/${id}`,
        DELETE: (id)=>`/companies/${id}`
    },
    // Invitations
    INVITATIONS: {
        LIST: "/invitations",
        CREATE: "/invitations",
        ACCEPT: (token)=>`/invitations/${token}/accept`
    },
    // Invoices
    INVOICES: {
        LIST: "/invoices",
        CREATE: "/invoices",
        GET: (id)=>`/invoices/${id}`,
        UPDATE: (id)=>`/invoices/${id}`,
        DELETE: (id)=>`/invoices/${id}`,
        PDF: (id)=>`/invoices/${id}/pdf`,
        SEND: (id)=>`/invoices/${id}/send`
    },
    // Recurring Invoices
    RECURRING_INVOICES: {
        LIST: "/invoices/recurring",
        CREATE: "/invoices/recurring",
        GET: (id)=>`/invoices/recurring/${id}`,
        UPDATE: (id)=>`/invoices/recurring/${id}`,
        DELETE: (id)=>`/invoices/recurring/${id}`
    },
    // Transactions (for future phases)
    TRANSACTIONS: {
        LIST: "/transactions",
        CREATE: "/transactions",
        GET: (id)=>`/transactions/${id}`,
        UPDATE: (id)=>`/transactions/${id}`,
        DELETE: (id)=>`/transactions/${id}`
    },
    // Customers
    CUSTOMERS: {
        LIST: "/customers",
        CREATE: "/customers",
        GET: (id)=>`/customers/${id}`,
        UPDATE: (id)=>`/customers/${id}`,
        DELETE: (id)=>`/customers/${id}`
    },
    // Inventory
    INVENTORY: {
        LIST: "/inventory",
        CREATE: "/inventory",
        GET: (id)=>`/inventory/${id}`,
        UPDATE: (id)=>`/inventory/${id}`,
        DELETE: (id)=>`/inventory/${id}`,
        PURCHASE: "/inventory/purchases"
    },
    // Projects and Inventory Items
    PROJECTS: {
        LIST: "/projects",
        CREATE: "/projects",
        GET: (id)=>`/projects/${id}`,
        UPDATE: (id)=>`/projects/${id}`,
        DELETE: (id)=>`/projects/${id}`,
        EXPENSES: (id)=>`/projects/${id}/expenses`,
        ITEMS: (id)=>`/projects/${id}/items`,
        TIME_ENTRIES: {
            LIST: (projectId)=>`/projects/${projectId}/time`,
            CREATE: (projectId)=>`/projects/${projectId}/time`,
            GET_COSTS: (projectId)=>`/projects/${projectId}/costs`
        }
    },
    // Reports
    REPORTS: {
        PROFIT_LOSS: "/reports/profit-loss",
        BALANCE_SHEET: "/reports/balance-sheet",
        CASH_FLOW: "/reports/cash-flow"
    }
};
}),
"[project]/lib/redux/slices/transaction-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "bulkDeleteTransactions",
    ()=>bulkDeleteTransactions,
    "bulkUpdateTransactions",
    ()=>bulkUpdateTransactions,
    "clearError",
    ()=>clearError,
    "clearFilters",
    ()=>clearFilters,
    "clearSelection",
    ()=>clearSelection,
    "createTransaction",
    ()=>createTransaction,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteTransaction",
    ()=>deleteTransaction,
    "fetchTransactions",
    ()=>fetchTransactions,
    "reconcileTransactions",
    ()=>reconcileTransactions,
    "selectAllTransactions",
    ()=>selectAllTransactions,
    "setCurrentTransaction",
    ()=>setCurrentTransaction,
    "setFilters",
    ()=>setFilters,
    "setSelectedTransactions",
    ()=>setSelectedTransactions,
    "toggleTransactionSelection",
    ()=>toggleTransactionSelection,
    "updateTransaction",
    ()=>updateTransaction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/endpoints.ts [app-ssr] (ecmascript)");
;
;
;
const initialState = {
    transactions: [],
    loading: false,
    error: null,
    currentTransaction: null,
    filters: {
        type: "all"
    },
    selectedTransactionIds: [],
    bulkOperationLoading: false
};
const fetchTransactions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("transactions/fetchAll", async ({ companyId, filters })=>{
    const params = new URLSearchParams({
        company_id: companyId
    });
    if (filters) {
        if (filters.type && filters.type !== "all") params.append("type", filters.type);
        if (filters.category_id) params.append("category_id", filters.category_id);
        if (filters.tags && filters.tags.length > 0) params.append("tags", filters.tags.join(","));
        if (filters.date_from) params.append("date_from", filters.date_from);
        if (filters.date_to) params.append("date_to", filters.date_to);
        if (filters.amount_min !== undefined) params.append("amount_min", filters.amount_min.toString());
        if (filters.amount_max !== undefined) params.append("amount_max", filters.amount_max.toString());
        if (filters.search) params.append("search", filters.search);
        if (filters.reconciled !== undefined) params.append("reconciled", filters.reconciled.toString());
    }
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get(`${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].TRANSACTIONS.LIST}?${params.toString()}`);
    return response.data;
});
const createTransaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("transactions/create", async ({ companyId, data })=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].TRANSACTIONS.CREATE, {
        ...data,
        company_id: companyId
    });
    return response.data;
});
const updateTransaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("transactions/update", async ({ id, data })=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].put(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].TRANSACTIONS.UPDATE(id), data);
    return response.data;
});
const deleteTransaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("transactions/delete", async (id)=>{
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].TRANSACTIONS.DELETE(id));
    return id;
});
const bulkDeleteTransactions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("transactions/bulkDelete", async (ids)=>{
    await Promise.all(ids.map((id)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].TRANSACTIONS.DELETE(id))));
    return ids;
});
const bulkUpdateTransactions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("transactions/bulkUpdate", async ({ ids, data })=>{
    const results = await Promise.all(ids.map((id)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].put(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].TRANSACTIONS.UPDATE(id), data)));
    return results.map((r)=>r.data);
});
const reconcileTransactions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("transactions/reconcile", async ({ ids, reconciled })=>{
    const results = await Promise.all(ids.map((id)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].put(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$endpoints$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].TRANSACTIONS.UPDATE(id), {
            reconciled
        })));
    return results.map((r)=>r.data);
});
const transactionSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "transactions",
    initialState,
    reducers: {
        setCurrentTransaction: (state, action)=>{
            state.currentTransaction = action.payload;
        },
        clearError: (state)=>{
            state.error = null;
        },
        setFilters: (state, action)=>{
            state.filters = action.payload;
        },
        clearFilters: (state)=>{
            state.filters = {
                type: "all"
            };
        },
        setSelectedTransactions: (state, action)=>{
            state.selectedTransactionIds = action.payload;
        },
        toggleTransactionSelection: (state, action)=>{
            const id = action.payload;
            if (state.selectedTransactionIds.includes(id)) {
                state.selectedTransactionIds = state.selectedTransactionIds.filter((tid)=>tid !== id);
            } else {
                state.selectedTransactionIds.push(id);
            }
        },
        selectAllTransactions: (state)=>{
            state.selectedTransactionIds = state.transactions.map((t)=>t.id);
        },
        clearSelection: (state)=>{
            state.selectedTransactionIds = [];
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(fetchTransactions.pending, (state)=>{
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchTransactions.fulfilled, (state, action)=>{
            state.loading = false;
            state.transactions = action.payload;
        });
        builder.addCase(fetchTransactions.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to fetch transactions";
        });
        builder.addCase(createTransaction.pending, (state)=>{
            state.loading = true;
            state.error = null;
        });
        builder.addCase(createTransaction.fulfilled, (state, action)=>{
            state.loading = false;
            state.transactions.unshift(action.payload);
        });
        builder.addCase(createTransaction.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to create transaction";
        });
        builder.addCase(updateTransaction.pending, (state)=>{
            state.loading = true;
            state.error = null;
        });
        builder.addCase(updateTransaction.fulfilled, (state, action)=>{
            state.loading = false;
            const index = state.transactions.findIndex((t)=>t.id === action.payload.id);
            if (index !== -1) {
                state.transactions[index] = action.payload;
            }
        });
        builder.addCase(updateTransaction.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to update transaction";
        });
        builder.addCase(deleteTransaction.pending, (state)=>{
            state.loading = true;
            state.error = null;
        });
        builder.addCase(deleteTransaction.fulfilled, (state, action)=>{
            state.loading = false;
            state.transactions = state.transactions.filter((t)=>t.id !== action.payload);
        });
        builder.addCase(deleteTransaction.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to delete transaction";
        });
        builder.addCase(bulkDeleteTransactions.pending, (state)=>{
            state.bulkOperationLoading = true;
            state.error = null;
        });
        builder.addCase(bulkDeleteTransactions.fulfilled, (state, action)=>{
            state.bulkOperationLoading = false;
            state.transactions = state.transactions.filter((t)=>!action.payload.includes(t.id));
            state.selectedTransactionIds = [];
        });
        builder.addCase(bulkDeleteTransactions.rejected, (state, action)=>{
            state.bulkOperationLoading = false;
            state.error = action.error.message || "Failed to delete transactions";
        });
        builder.addCase(bulkUpdateTransactions.pending, (state)=>{
            state.bulkOperationLoading = true;
            state.error = null;
        });
        builder.addCase(bulkUpdateTransactions.fulfilled, (state, action)=>{
            state.bulkOperationLoading = false;
            action.payload.forEach((updated)=>{
                const index = state.transactions.findIndex((t)=>t.id === updated.id);
                if (index !== -1) {
                    state.transactions[index] = updated;
                }
            });
            state.selectedTransactionIds = [];
        });
        builder.addCase(bulkUpdateTransactions.rejected, (state, action)=>{
            state.bulkOperationLoading = false;
            state.error = action.error.message || "Failed to update transactions";
        });
        builder.addCase(reconcileTransactions.pending, (state)=>{
            state.bulkOperationLoading = true;
            state.error = null;
        });
        builder.addCase(reconcileTransactions.fulfilled, (state, action)=>{
            state.bulkOperationLoading = false;
            action.payload.forEach((updated)=>{
                const index = state.transactions.findIndex((t)=>t.id === updated.id);
                if (index !== -1) {
                    state.transactions[index] = updated;
                }
            });
            state.selectedTransactionIds = [];
        });
        builder.addCase(reconcileTransactions.rejected, (state, action)=>{
            state.bulkOperationLoading = false;
            state.error = action.error.message || "Failed to reconcile transactions";
        });
    }
});
const { setCurrentTransaction, clearError, setFilters, clearFilters, setSelectedTransactions, toggleTransactionSelection, selectAllTransactions, clearSelection } = transactionSlice.actions;
const __TURBOPACK__default__export__ = transactionSlice.reducer;
}),
"[project]/lib/redux/slices/category-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearError",
    ()=>clearError,
    "createCategory",
    ()=>createCategory,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteCategory",
    ()=>deleteCategory,
    "fetchCategories",
    ()=>fetchCategories,
    "updateCategory",
    ()=>updateCategory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    categories: [],
    loading: false,
    error: null
};
const fetchCategories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("categories/fetchAll", async (companyId)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get(`/api/categories?company_id=${companyId}`);
    return response.data;
});
const createCategory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("categories/create", async ({ companyId, data })=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post("/api/categories", {
        ...data,
        company_id: companyId
    });
    return response.data;
});
const updateCategory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("categories/update", async ({ id, data })=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].put(`/api/categories/${id}`, data);
    return response.data;
});
const deleteCategory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("categories/delete", async (id)=>{
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].delete(`/api/categories/${id}`);
    return id;
});
const categorySlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "categories",
    initialState,
    reducers: {
        clearError: (state)=>{
            state.error = null;
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(fetchCategories.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchCategories.fulfilled, (state, action)=>{
            state.loading = false;
            state.categories = action.payload;
        }).addCase(fetchCategories.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to fetch categories";
        }).addCase(createCategory.fulfilled, (state, action)=>{
            state.categories.push(action.payload);
        }).addCase(updateCategory.fulfilled, (state, action)=>{
            const index = state.categories.findIndex((c)=>c.id === action.payload.id);
            if (index !== -1) {
                state.categories[index] = action.payload;
            }
        }).addCase(deleteCategory.fulfilled, (state, action)=>{
            state.categories = state.categories.filter((c)=>c.id !== action.payload);
        });
    }
});
const { clearError } = categorySlice.actions;
const __TURBOPACK__default__export__ = categorySlice.reducer;
}),
"[project]/lib/redux/slices/tag-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearError",
    ()=>clearError,
    "createTag",
    ()=>createTag,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteTag",
    ()=>deleteTag,
    "fetchTags",
    ()=>fetchTags
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    tags: [],
    loading: false,
    error: null
};
const fetchTags = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("tags/fetchAll", async (companyId)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get(`/api/tags?company_id=${companyId}`);
    return response.data;
});
const createTag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("tags/create", async ({ companyId, data })=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post("/api/tags", {
        ...data,
        company_id: companyId
    });
    return response.data;
});
const deleteTag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("tags/delete", async (id)=>{
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].delete(`/api/tags/${id}`);
    return id;
});
const tagSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "tags",
    initialState,
    reducers: {
        clearError: (state)=>{
            state.error = null;
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(fetchTags.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchTags.fulfilled, (state, action)=>{
            state.loading = false;
            state.tags = action.payload;
        }).addCase(fetchTags.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to fetch tags";
        }).addCase(createTag.fulfilled, (state, action)=>{
            state.tags.push(action.payload);
        }).addCase(deleteTag.fulfilled, (state, action)=>{
            state.tags = state.tags.filter((t)=>t.id !== action.payload);
        });
    }
});
const { clearError } = tagSlice.actions;
const __TURBOPACK__default__export__ = tagSlice.reducer;
}),
"[project]/lib/redux/slices/customer-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createCustomer",
    ()=>createCustomer,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteCustomer",
    ()=>deleteCustomer,
    "fetchCustomers",
    ()=>fetchCustomers,
    "updateCustomer",
    ()=>updateCustomer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    items: [],
    loading: false,
    error: null
};
const fetchCustomers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("customers/fetchAll", async (_, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get("/api/customers");
        return response.data;
    } catch (error) {
        return rejectWithValue("Failed to fetch customers");
    }
});
const createCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("customers/create", async (customer, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post("/api/customers", customer);
        return response.data;
    } catch (error) {
        return rejectWithValue("Failed to create customer");
    }
});
const updateCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("customers/update", async ({ id, data }, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].put(`/api/customers/${id}`, data);
        return response.data;
    } catch (error) {
        return rejectWithValue("Failed to update customer");
    }
});
const deleteCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("customers/delete", async (id, { rejectWithValue })=>{
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].delete(`/api/customers/${id}`);
        return id;
    } catch (error) {
        return rejectWithValue("Failed to delete customer");
    }
});
const customerSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "customers",
    initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder.addCase(fetchCustomers.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchCustomers.fulfilled, (state, action)=>{
            state.loading = false;
            state.items = action.payload;
        }).addCase(fetchCustomers.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        }).addCase(createCustomer.fulfilled, (state, action)=>{
            state.items.push(action.payload);
        }).addCase(updateCustomer.fulfilled, (state, action)=>{
            const index = state.items.findIndex((c)=>c.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        }).addCase(deleteCustomer.fulfilled, (state, action)=>{
            state.items = state.items.filter((c)=>c.id !== action.payload);
        });
    }
});
const __TURBOPACK__default__export__ = customerSlice.reducer;
}),
"[project]/lib/redux/slices/invoice-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearCurrentInvoice",
    ()=>clearCurrentInvoice,
    "createInvoice",
    ()=>createInvoice,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteInvoice",
    ()=>deleteInvoice,
    "fetchInvoiceById",
    ()=>fetchInvoiceById,
    "fetchInvoices",
    ()=>fetchInvoices,
    "sendInvoiceEmail",
    ()=>sendInvoiceEmail,
    "setCurrentInvoice",
    ()=>setCurrentInvoice,
    "updateInvoice",
    ()=>updateInvoice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    invoices: [],
    currentInvoice: null,
    loading: false,
    error: null,
    pagination: {
        current_page: 1,
        total_pages: 1,
        total_items: 0
    }
};
const fetchInvoices = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("invoices/fetchInvoices", async (params)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get("/api/invoices", {
        params
    });
    return response.data;
});
const fetchInvoiceById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("invoices/fetchInvoiceById", async (id)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get(`/api/invoices/${id}`);
    return response.data;
});
const createInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("invoices/createInvoice", async (data)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post("/api/invoices", data);
    return response.data;
});
const updateInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("invoices/updateInvoice", async ({ id, data })=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].put(`/api/invoices/${id}`, data);
    return response.data;
});
const deleteInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("invoices/deleteInvoice", async (id)=>{
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].delete(`/api/invoices/${id}`);
    return id;
});
const sendInvoiceEmail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("invoices/sendInvoiceEmail", async ({ id, email })=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post(`/api/invoices/${id}/send`, {
        email
    });
    return response.data;
});
const invoiceSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "invoices",
    initialState,
    reducers: {
        setCurrentInvoice: (state, action)=>{
            state.currentInvoice = action.payload;
        },
        clearCurrentInvoice: (state)=>{
            state.currentInvoice = null;
        }
    },
    extraReducers: (builder)=>{
        // Fetch invoices
        builder.addCase(fetchInvoices.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchInvoices.fulfilled, (state, action)=>{
            state.loading = false;
            state.invoices = action.payload.invoices;
            state.pagination = action.payload.pagination;
        }).addCase(fetchInvoices.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to fetch invoices";
        });
        // Fetch invoice by ID
        builder.addCase(fetchInvoiceById.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchInvoiceById.fulfilled, (state, action)=>{
            state.loading = false;
            state.currentInvoice = action.payload;
        }).addCase(fetchInvoiceById.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to fetch invoice";
        });
        // Create invoice
        builder.addCase(createInvoice.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(createInvoice.fulfilled, (state, action)=>{
            state.loading = false;
            state.invoices.push(action.payload);
            state.currentInvoice = action.payload;
        }).addCase(createInvoice.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to create invoice";
        });
        // Update invoice
        builder.addCase(updateInvoice.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(updateInvoice.fulfilled, (state, action)=>{
            state.loading = false;
            const index = state.invoices.findIndex((inv)=>inv.id === action.payload.id);
            if (index >= 0) {
                state.invoices[index] = action.payload;
            }
            if (state.currentInvoice?.id === action.payload.id) {
                state.currentInvoice = action.payload;
            }
        }).addCase(updateInvoice.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to update invoice";
        });
        // Delete invoice
        builder.addCase(deleteInvoice.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(deleteInvoice.fulfilled, (state, action)=>{
            state.loading = false;
            state.invoices = state.invoices.filter((inv)=>inv.id !== action.payload);
            if (state.currentInvoice?.id === action.payload) {
                state.currentInvoice = null;
            }
        }).addCase(deleteInvoice.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to delete invoice";
        });
        // Send invoice email
        builder.addCase(sendInvoiceEmail.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(sendInvoiceEmail.fulfilled, (state, action)=>{
            state.loading = false;
            const index = state.invoices.findIndex((inv)=>inv.id === action.payload.id);
            if (index >= 0) {
                state.invoices[index] = action.payload;
            }
            if (state.currentInvoice?.id === action.payload.id) {
                state.currentInvoice = action.payload;
            }
        }).addCase(sendInvoiceEmail.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to send invoice";
        });
    }
});
const { setCurrentInvoice, clearCurrentInvoice } = invoiceSlice.actions;
const __TURBOPACK__default__export__ = invoiceSlice.reducer;
}),
"[project]/lib/redux/slices/payment-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearPaymentError",
    ()=>clearPaymentError,
    "createCheckoutSession",
    ()=>createCheckoutSession,
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchInvoicePayments",
    ()=>fetchInvoicePayments,
    "recordManualPayment",
    ()=>recordManualPayment
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    payments: [],
    loading: false,
    error: null,
    currentPayment: null
};
const fetchInvoicePayments = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("payments/fetchInvoicePayments", async (invoiceId)=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get(`/api/invoices/${invoiceId}/payments`);
    return data;
});
const recordManualPayment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("payments/recordManualPayment", async ({ invoiceId, amount })=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post(`/api/invoices/${invoiceId}/payments`, {
        amount,
        payment_method: "manual"
    });
    return data;
});
const createCheckoutSession = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("payments/createCheckoutSession", async ({ invoiceId, amount, customerEmail })=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post(`/api/invoices/${invoiceId}/checkout`, {
        amount,
        customerEmail
    });
    return data;
});
const paymentSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "payments",
    initialState,
    reducers: {
        clearPaymentError: (state)=>{
            state.error = null;
        }
    },
    extraReducers: (builder)=>{
        // Fetch invoice payments
        builder.addCase(fetchInvoicePayments.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchInvoicePayments.fulfilled, (state, action)=>{
            state.loading = false;
            state.payments = action.payload;
        }).addCase(fetchInvoicePayments.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to fetch payments";
        });
        // Record manual payment
        builder.addCase(recordManualPayment.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(recordManualPayment.fulfilled, (state, action)=>{
            state.loading = false;
            state.payments.push(action.payload);
        }).addCase(recordManualPayment.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to record payment";
        });
        // Create checkout session
        builder.addCase(createCheckoutSession.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(createCheckoutSession.fulfilled, (state)=>{
            state.loading = false;
        }).addCase(createCheckoutSession.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to create checkout session";
        });
    }
});
const { clearPaymentError } = paymentSlice.actions;
const __TURBOPACK__default__export__ = paymentSlice.reducer;
}),
"[project]/lib/redux/slices/recurring-invoice-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createRecurringInvoice",
    ()=>createRecurringInvoice,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteRecurringInvoice",
    ()=>deleteRecurringInvoice,
    "fetchRecurringInvoices",
    ()=>fetchRecurringInvoices,
    "updateRecurringInvoice",
    ()=>updateRecurringInvoice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    recurringInvoices: [],
    loading: false,
    error: null
};
const fetchRecurringInvoices = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("recurringInvoices/fetchRecurringInvoices", async (params)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get("/api/invoices/recurring", {
        params
    });
    return response.data;
});
const createRecurringInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("recurringInvoices/createRecurringInvoice", async (data)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post("/api/invoices/recurring", data);
    return response.data;
});
const updateRecurringInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("recurringInvoices/updateRecurringInvoice", async ({ id, data })=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].put(`/api/invoices/recurring/${id}`, data);
    return response.data;
});
const deleteRecurringInvoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("recurringInvoices/deleteRecurringInvoice", async (id)=>{
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].delete(`/api/invoices/recurring/${id}`);
    return id;
});
const recurringInvoiceSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "recurringInvoices",
    initialState,
    reducers: {},
    extraReducers: (builder)=>{
        // Fetch
        builder.addCase(fetchRecurringInvoices.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchRecurringInvoices.fulfilled, (state, action)=>{
            state.loading = false;
            state.recurringInvoices = action.payload;
        }).addCase(fetchRecurringInvoices.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to fetch recurring invoices";
        });
        // Create
        builder.addCase(createRecurringInvoice.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(createRecurringInvoice.fulfilled, (state, action)=>{
            state.loading = false;
            state.recurringInvoices.push(action.payload);
        }).addCase(createRecurringInvoice.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to create recurring invoice";
        });
        // Update
        builder.addCase(updateRecurringInvoice.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(updateRecurringInvoice.fulfilled, (state, action)=>{
            state.loading = false;
            const index = state.recurringInvoices.findIndex((ri)=>ri.id === action.payload.id);
            if (index >= 0) {
                state.recurringInvoices[index] = action.payload;
            }
        }).addCase(updateRecurringInvoice.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to update recurring invoice";
        });
        // Delete
        builder.addCase(deleteRecurringInvoice.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(deleteRecurringInvoice.fulfilled, (state, action)=>{
            state.loading = false;
            state.recurringInvoices = state.recurringInvoices.filter((ri)=>ri.id !== action.payload);
        }).addCase(deleteRecurringInvoice.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message || "Failed to delete recurring invoice";
        });
    }
});
const __TURBOPACK__default__export__ = recurringInvoiceSlice.reducer;
}),
"[project]/lib/redux/slices/inventory-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addPurchaseEntry",
    ()=>addPurchaseEntry,
    "createInventoryItem",
    ()=>createInventoryItem,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteInventoryItem",
    ()=>deleteInventoryItem,
    "fetchInventoryItems",
    ()=>fetchInventoryItems,
    "resetInventoryError",
    ()=>resetInventoryError,
    "updateInventoryItem",
    ()=>updateInventoryItem
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    items: [],
    purchaseEntries: [],
    loading: false,
    error: null,
    pagination: {
        page: 1,
        pageSize: 10,
        total: 0
    }
};
const fetchInventoryItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("inventory/fetchItems", async ({ page = 1, pageSize = 10 }, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get("/api/inventory", {
            params: {
                page,
                pageSize
            }
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch inventory items");
    }
});
const createInventoryItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("inventory/createItem", async (data, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post("/api/inventory", data);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to create item");
    }
});
const updateInventoryItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("inventory/updateItem", async ({ id, data }, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].put(`/api/inventory/${id}`, data);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to update item");
    }
});
const deleteInventoryItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("inventory/deleteItem", async (id, { rejectWithValue })=>{
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].delete(`/api/inventory/${id}`);
        return id;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to delete item");
    }
});
const addPurchaseEntry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("inventory/addPurchaseEntry", async (data, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post("/api/inventory/purchases", data);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to add purchase entry");
    }
});
// Slice
const inventorySlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "inventory",
    initialState,
    reducers: {
        resetInventoryError: (state)=>{
            state.error = null;
        }
    },
    extraReducers: (builder)=>{
        // Fetch items
        builder.addCase(fetchInventoryItems.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchInventoryItems.fulfilled, (state, action)=>{
            state.loading = false;
            state.items = Array.isArray(action.payload) ? action.payload : action.payload?.data || [];
            state.pagination = action.payload?.pagination || {
                page: 1,
                pageSize: 10,
                total: 0
            };
        }).addCase(fetchInventoryItems.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        });
        // Create item
        builder.addCase(createInventoryItem.pending, (state)=>{
            state.loading = true;
        }).addCase(createInventoryItem.fulfilled, (state, action)=>{
            state.loading = false;
            state.items.unshift(action.payload);
        }).addCase(createInventoryItem.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        });
        // Update item
        builder.addCase(updateInventoryItem.fulfilled, (state, action)=>{
            const index = state.items.findIndex((item)=>item.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        }).addCase(updateInventoryItem.rejected, (state, action)=>{
            state.error = action.payload;
        });
        // Delete item
        builder.addCase(deleteInventoryItem.fulfilled, (state, action)=>{
            state.items = state.items.filter((item)=>item.id !== action.payload);
        }).addCase(deleteInventoryItem.rejected, (state, action)=>{
            state.error = action.payload;
        });
        // Add purchase entry
        builder.addCase(addPurchaseEntry.fulfilled, (state, action)=>{
            state.purchaseEntries.unshift(action.payload);
        }).addCase(addPurchaseEntry.rejected, (state, action)=>{
            state.error = action.payload;
        });
    }
});
const { resetInventoryError } = inventorySlice.actions;
const __TURBOPACK__default__export__ = inventorySlice.reducer;
}),
"[project]/lib/redux/slices/project-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearSelectedProject",
    ()=>clearSelectedProject,
    "createProject",
    ()=>createProject,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteProject",
    ()=>deleteProject,
    "fetchProjectById",
    ()=>fetchProjectById,
    "fetchProjects",
    ()=>fetchProjects,
    "resetProjectError",
    ()=>resetProjectError,
    "updateProject",
    ()=>updateProject
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    projects: [],
    selectedProject: null,
    loading: false,
    error: null,
    pagination: {
        page: 1,
        pageSize: 10,
        total: 0
    }
};
const fetchProjects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("projects/fetchProjects", async ({ page = 1, pageSize = 10 }, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get("/api/projects", {
            params: {
                page,
                pageSize
            }
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch projects");
    }
});
const createProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("projects/createProject", async (data, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post("/api/projects", data);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to create project");
    }
});
const updateProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("projects/updateProject", async ({ id, data }, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].put(`/api/projects/${id}`, data);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to update project");
    }
});
const deleteProject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("projects/deleteProject", async (id, { rejectWithValue })=>{
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].delete(`/api/projects/${id}`);
        return id;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to delete project");
    }
});
const fetchProjectById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("projects/fetchProjectById", async (id, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get(`/api/projects/${id}`);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch project");
    }
});
// Slice
const projectSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "projects",
    initialState,
    reducers: {
        resetProjectError: (state)=>{
            state.error = null;
        },
        clearSelectedProject: (state)=>{
            state.selectedProject = null;
        }
    },
    extraReducers: (builder)=>{
        // Fetch projects
        builder.addCase(fetchProjects.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchProjects.fulfilled, (state, action)=>{
            state.loading = false;
            state.projects = action.payload.data;
            state.pagination = action.payload.pagination;
        }).addCase(fetchProjects.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        });
        // Create project
        builder.addCase(createProject.pending, (state)=>{
            state.loading = true;
        }).addCase(createProject.fulfilled, (state, action)=>{
            state.loading = false;
            state.projects.unshift(action.payload);
        }).addCase(createProject.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        });
        // Update project
        builder.addCase(updateProject.fulfilled, (state, action)=>{
            const index = state.projects.findIndex((p)=>p.id === action.payload.id);
            if (index !== -1) {
                state.projects[index] = action.payload;
            }
            if (state.selectedProject?.id === action.payload.id) {
                state.selectedProject = action.payload;
            }
        }).addCase(updateProject.rejected, (state, action)=>{
            state.error = action.payload;
        });
        // Delete project
        builder.addCase(deleteProject.fulfilled, (state, action)=>{
            state.projects = state.projects.filter((p)=>p.id !== action.payload);
        }).addCase(deleteProject.rejected, (state, action)=>{
            state.error = action.payload;
        });
        // Fetch project by ID
        builder.addCase(fetchProjectById.pending, (state)=>{
            state.loading = true;
        }).addCase(fetchProjectById.fulfilled, (state, action)=>{
            state.loading = false;
            state.selectedProject = action.payload;
        }).addCase(fetchProjectById.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        });
    }
});
const { resetProjectError, clearSelectedProject } = projectSlice.actions;
const __TURBOPACK__default__export__ = projectSlice.reducer;
}),
"[project]/lib/redux/slices/time-entry-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addTimeEntry",
    ()=>addTimeEntry,
    "clearError",
    ()=>clearError,
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchProjectTimeEntries",
    ()=>fetchProjectTimeEntries
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    entries: [],
    loading: false,
    error: null
};
const addTimeEntry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("timeEntries/add", async (data, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].post(`/api/projects/${data.projectId}/time`, data);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to add time entry");
    }
});
const fetchProjectTimeEntries = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("timeEntries/fetchByProject", async (projectId, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get(`/api/projects/${projectId}/time`);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch time entries");
    }
});
const timeEntrySlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "timeEntries",
    initialState,
    reducers: {
        clearError: (state)=>{
            state.error = null;
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(addTimeEntry.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(addTimeEntry.fulfilled, (state, action)=>{
            state.loading = false;
            state.entries.unshift(action.payload);
        }).addCase(addTimeEntry.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        }).addCase(fetchProjectTimeEntries.pending, (state)=>{
            state.loading = true;
        }).addCase(fetchProjectTimeEntries.fulfilled, (state, action)=>{
            state.loading = false;
            state.entries = action.payload;
        }).addCase(fetchProjectTimeEntries.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        });
    }
});
const { clearError } = timeEntrySlice.actions;
const __TURBOPACK__default__export__ = timeEntrySlice.reducer;
}),
"[project]/lib/redux/slices/report-slice.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchBalanceSheetReport",
    ()=>fetchBalanceSheetReport,
    "fetchCashFlowReport",
    ()=>fetchCashFlowReport,
    "fetchProfitLossReport",
    ()=>fetchProfitLossReport,
    "setDateRange",
    ()=>setDateRange
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/axios-config.ts [app-ssr] (ecmascript)");
;
;
const initialState = {
    profitLoss: null,
    balanceSheet: null,
    cashFlow: null,
    loading: false,
    error: null,
    dateRange: {
        startDate: new Date(new Date().getFullYear(), 0, 1).toISOString().split("T")[0],
        endDate: new Date().toISOString().split("T")[0]
    }
};
const fetchProfitLossReport = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("reports/fetchProfitLoss", async ({ startDate, endDate }, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get("/api/reports/profit-loss", {
            params: {
                startDate,
                endDate
            }
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch P&L report");
    }
});
const fetchBalanceSheetReport = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("reports/fetchBalanceSheet", async (date, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get("/api/reports/balance-sheet", {
            params: {
                date
            }
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch balance sheet");
    }
});
const fetchCashFlowReport = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("reports/fetchCashFlow", async ({ startDate, endDate }, { rejectWithValue })=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$axios$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"].get("/api/reports/cash-flow", {
            params: {
                startDate,
                endDate
            }
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch cash flow report");
    }
});
const reportSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "reports",
    initialState,
    reducers: {
        setDateRange: (state, action)=>{
            state.dateRange = action.payload;
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(fetchProfitLossReport.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchProfitLossReport.fulfilled, (state, action)=>{
            state.loading = false;
            state.profitLoss = action.payload;
        }).addCase(fetchProfitLossReport.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        }).addCase(fetchBalanceSheetReport.fulfilled, (state, action)=>{
            state.balanceSheet = action.payload;
        }).addCase(fetchCashFlowReport.fulfilled, (state, action)=>{
            state.cashFlow = action.payload;
        });
    }
});
const { setDateRange } = reportSlice.actions;
const __TURBOPACK__default__export__ = reportSlice.reducer;
}),
"[project]/lib/redux/store.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "store",
    ()=>store
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$redux$2f$dist$2f$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/redux/dist/redux.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/auth-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$ui$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/ui-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$app$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/app-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$company$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/company-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$transaction$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/transaction-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$category$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/category-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$tag$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/tag-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$customer$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/customer-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$invoice$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/invoice-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$payment$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/payment-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$recurring$2d$invoice$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/recurring-invoice-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$inventory$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/inventory-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$project$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/project-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$time$2d$entry$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/time-entry-slice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$report$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/slices/report-slice.ts [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const rootReducer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$redux$2f$dist$2f$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["combineReducers"])({
    auth: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$auth$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    ui: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$ui$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    app: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$app$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    company: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$company$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    transactions: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$transaction$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    categories: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$category$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    tags: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$tag$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    customers: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$customer$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    invoices: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$invoice$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    payments: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$payment$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    recurringInvoices: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$recurring$2d$invoice$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    inventory: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$inventory$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    projects: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$project$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    timeEntries: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$time$2d$entry$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    reports: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$slices$2f$report$2d$slice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
});
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
    reducer: rootReducer
});
}),
"[project]/components/providers/redux-provider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ReduxProvider",
    ()=>ReduxProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redux/store.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function ReduxProvider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redux$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["store"],
        children: children
    }, void 0, false, {
        fileName: "[project]/components/providers/redux-provider.tsx",
        lineNumber: 9,
        columnNumber: 10
    }, this);
}
}),
"[project]/components/providers/snackbar-provider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SnackbarProvider",
    ()=>SnackbarProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$notistack$2f$notistack$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/notistack/notistack.esm.js [app-ssr] (ecmascript)");
"use client";
;
;
function SnackbarProvider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$notistack$2f$notistack$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SnackbarProvider"], {
        maxSnack: 3,
        anchorOrigin: {
            vertical: "top",
            horizontal: "right"
        },
        autoHideDuration: 5000,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/providers/snackbar-provider.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9948765e._.js.map