import axios from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api"

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Response interceptor to handle API response format
api.interceptors.response.use(
  (response) => {
    // API format: { statusCode, data, message, errors }
    return response.data
  },
  (error) => {
    const message = error.response?.data?.message || "An error occurred"
    return Promise.reject(new Error(message))
  },
)

// Departments
export const departmentsApi = {
  getAll: () => api.get("/departments"),
  getById: (id) => api.get(`/departments/${id}`),
  create: (data) => api.post("/departments", data),
  update: (id, data) => api.put(`/departments/${id}`, data),
  delete: (id) => api.delete(`/departments/${id}`),
}

// SubDepartments
export const subDepartmentsApi = {
  getAll: (departmentId) => api.get(`/departments/${departmentId}/subdepartments`),
  getById: (id) => api.get(`/subdepartments/${id}`),
  create: (data) => api.post("/subdepartments", data),
  update: (id, data) => api.put(`/subdepartments/${id}`, data),
  delete: (id) => api.delete(`/subdepartments/${id}`),
}

// Employees
export const employeesApi = {
  getAll: (departmentId) => api.get("/employees", { params: { departmentId } }),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post("/employees", data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
}

// Fixed Assets
export const fixedAssetsApi = {
  getAll: (departmentId) => api.get("/fixed-assets", { params: { departmentId } }),
  getById: (id) => api.get(`/fixed-assets/${id}`),
  create: (data) => api.post("/fixed-assets", data),
  update: (id, data) => api.put(`/fixed-assets/${id}`, data),
  delete: (id) => api.delete(`/fixed-assets/${id}`),
  transfer: (id, data) => api.post(`/fixed-assets/${id}/transfer`, data),
}

// Inventory Items
export const inventoryApi = {
  getAll: (departmentId) => api.get("/inventory", { params: { departmentId } }),
  getById: (id) => api.get(`/inventory/${id}`),
  create: (data) => api.post("/inventory", data),
  update: (id, data) => api.put(`/inventory/${id}`, data),
  delete: (id) => api.delete(`/inventory/${id}`),
}

// Asset Transactions
export const transactionsApi = {
  getAll: (departmentId) => api.get("/transactions", { params: { departmentId } }),
  getById: (id) => api.get(`/transactions/${id}`),
  create: (data) => api.post("/transactions", data),
}

// Reports
export const reportsApi = {
  getByDepartment: (departmentId) => api.get("/reports/by-department", { params: { departmentId } }),
  getByEmployee: (departmentId) => api.get("/reports/by-employee", { params: { departmentId } }),
  export: (type, departmentId) =>
    api.get(`/reports/export/${type}`, { params: { departmentId }, responseType: "blob" }),
}

export default api
