"use client"

import { useState, useEffect } from "react"
import Grid from "@mui/material/Grid"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemText from "@mui/material/ListItemText"
import ListItemAvatar from "@mui/material/ListItemAvatar"
import Avatar from "@mui/material/Avatar"
import Chip from "@mui/material/Chip"
import ComputerIcon from "@mui/icons-material/Computer"
import CategoryIcon from "@mui/icons-material/Category"
import PeopleIcon from "@mui/icons-material/People"
import SwapHorizIcon from "@mui/icons-material/SwapHoriz"
import PageHeader from "../components/common/PageHeader"
import StatCard from "../components/common/StatCard"
import { useApp } from "../context/AppContext"
import {
  getAssetsByDepartment,
  getInventoryByDepartment,
  getEmployeesByDepartment,
  getTransactionsByDepartment,
} from "../data/mockData"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"

const COLORS = ["#C41E3A", "#E8919F", "#A31830", "#F5C6CE", "#8B1528"]

export default function Dashboard() {
  const { selectedDepartment, departments } = useApp()
  const [stats, setStats] = useState({
    fixedAssets: 0,
    inventoryItems: 0,
    employees: 0,
    transactions: 0,
  })
  const [assetsByDept, setAssetsByDept] = useState([])
  const [recentTransactions, setRecentTransactions] = useState([])
  const [assetsByCategory, setAssetsByCategory] = useState([])

  useEffect(() => {
    // Calculate stats for selected department
    const deptFixedAssets = getAssetsByDepartment(selectedDepartment?.id)
    const deptInventory = getInventoryByDepartment(selectedDepartment?.id)
    const deptEmployees = getEmployeesByDepartment(selectedDepartment?.id)
    const deptTransactions = getTransactionsByDepartment(selectedDepartment?.id)

    setStats({
      fixedAssets: deptFixedAssets.length,
      inventoryItems: deptInventory.reduce((sum, item) => sum + item.quantity, 0),
      employees: deptEmployees.length,
      transactions: deptTransactions.length,
    })

    // Assets by department chart data
    const deptData = departments.map((dept) => ({
      name: dept.name.replace(" Branch", ""),
      assets: getAssetsByDepartment(dept.id).length,
      inventory: getInventoryByDepartment(dept.id).length,
    }))
    setAssetsByDept(deptData)

    // Recent transactions
    setRecentTransactions(deptTransactions.slice(0, 5))

    // Assets by category
    const categoryMap = {}
    deptFixedAssets.forEach((asset) => {
      categoryMap[asset.category] = (categoryMap[asset.category] || 0) + 1
    })
    const categoryData = Object.entries(categoryMap).map(([name, value]) => ({
      name,
      value,
    }))
    setAssetsByCategory(categoryData)
  }, [selectedDepartment, departments])

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        subtitle={`Overview for ${selectedDepartment?.name || "All Branches"}`}
        breadcrumbs={["Home", "Dashboard"]}
      />

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Fixed Assets" value={stats.fixedAssets} icon={ComputerIcon} color="#C41E3A" trend={5} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Inventory Items"
            value={stats.inventoryItems}
            icon={CategoryIcon}
            color="#2196F3"
            trend={12}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Employees" value={stats.employees} icon={PeopleIcon} color="#4CAF50" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title="Transactions" value={stats.transactions} icon={SwapHorizIcon} color="#FF9800" trend={-3} />
        </Grid>
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Assets by Department
              </Typography>
              <Box sx={{ height: 300, mt: 2 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={assetsByDept}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 8,
                        border: "1px solid #E0E0E0",
                      }}
                    />
                    <Bar dataKey="assets" name="Fixed Assets" fill="#C41E3A" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="inventory" name="Inventory" fill="#E8919F" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Assets by Category
              </Typography>
              <Box sx={{ height: 300, mt: 2 }}>
                {assetsByCategory.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={assetsByCategory}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {assetsByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <Box
                    sx={{
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Typography color="text.secondary">No data available</Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Transactions */}
      <Card>
        <CardContent>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h6" fontWeight={600}>
              Recent Transactions
            </Typography>
            <Chip label={`${recentTransactions.length} total`} size="small" />
          </Box>
          {recentTransactions.length > 0 ? (
            <List>
              {recentTransactions.map((tx) => (
                <ListItem
                  key={tx.id}
                  sx={{
                    bgcolor: "#F8F9FA",
                    borderRadius: 2,
                    mb: 1,
                  }}
                >
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: "primary.light" }}>
                      <SwapHorizIcon sx={{ color: "primary.main" }} />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={tx.assetName}
                    secondary={
                      <Box component="span">
                        {tx.fromEmployeeName ? `${tx.fromEmployeeName} → ` : "New → "}
                        {tx.toEmployeeName}
                      </Box>
                    }
                  />
                  <Box sx={{ textAlign: "right" }}>
                    <Chip
                      label={tx.type}
                      size="small"
                      color={tx.type === "Transfer" ? "primary" : "default"}
                      sx={{ mb: 0.5 }}
                    />
                    <Typography variant="caption" display="block" color="text.secondary">
                      {tx.date}
                    </Typography>
                  </Box>
                </ListItem>
              ))}
            </List>
          ) : (
            <Box
              sx={{
                py: 4,
                textAlign: "center",
              }}
            >
              <Typography color="text.secondary">No recent transactions</Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}
