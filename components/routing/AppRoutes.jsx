"use client"

import { useApp } from "../../context/AppContext"
import Dashboard from "../../pages/Dashboard"
import FixedAssets from "../../pages/FixedAssets"
import InventoryItems from "../../pages/InventoryItems"
import Employees from "../../pages/Employees"
import Transactions from "../../pages/Transactions"
import Reports from "../../pages/Reports"
import Settings from "../../pages/Settings"

export default function AppRoutes() {
  const { currentPage, isAdmin } = useApp()

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />
      case "fixed-assets":
        return <FixedAssets />
      case "inventory-items":
        return <InventoryItems />
      case "employees":
        return <Employees />
      case "transactions":
        return <Transactions />
      case "reports":
        return <Reports />
      case "settings":
        return isAdmin ? <Settings /> : <Dashboard />
      default:
        return <Dashboard />
    }
  }

  return renderPage()
}
