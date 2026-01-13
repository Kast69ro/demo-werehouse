"use client"

import { createContext, useContext, useState, useMemo } from "react"

const AppContext = createContext(null)

// Mock data for departments
const mockDepartments = [
  { id: 1, name: "Main Branch", code: "MB001" },
  { id: 2, name: "Downtown Branch", code: "DB002" },
  { id: 3, name: "West Side Branch", code: "WB003" },
]

export function AppProvider({ children }) {
  const [user, setUser] = useState({
    id: 1,
    name: "John Admin",
    role: "admin", // 'admin' or 'user'
    email: "john.admin@bank.com",
  })

  const [selectedDepartment, setSelectedDepartment] = useState(mockDepartments[0])
  const [departments, setDepartments] = useState(mockDepartments)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentPage, setCurrentPage] = useState("dashboard")

  const isAdmin = user?.role === "admin"

  const value = useMemo(
    () => ({
      user,
      setUser,
      isAdmin,
      selectedDepartment,
      setSelectedDepartment,
      departments,
      setDepartments,
      sidebarOpen,
      setSidebarOpen,
      currentPage,
      setCurrentPage,
    }),
    [user, isAdmin, selectedDepartment, departments, sidebarOpen, currentPage],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within AppProvider")
  }
  return context
}
