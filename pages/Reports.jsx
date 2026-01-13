"use client"

import { useState, useEffect } from "react"
import Box from "@mui/material/Box"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Tabs from "@mui/material/Tabs"
import Tab from "@mui/material/Tab"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Avatar from "@mui/material/Avatar"
import Chip from "@mui/material/Chip"
import DownloadIcon from "@mui/icons-material/Download"
import BusinessIcon from "@mui/icons-material/Business"
import PersonIcon from "@mui/icons-material/Person"
import PageHeader from "../components/common/PageHeader"
import { useApp } from "../context/AppContext"
import {
  getAssetsByDepartment,
  getInventoryByDepartment,
  getEmployeesByDepartment,
  getAssetsByEmployee,
  getInventoryByEmployee,
} from "../data/mockData"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

function TabPanel({ children, value, index }) {
  return (
    <Box role="tabpanel" hidden={value !== index} sx={{ pt: 3 }}>
      {value === index && children}
    </Box>
  )
}

export default function Reports() {
  const { selectedDepartment, departments } = useApp()
  const [tabValue, setTabValue] = useState(0)
  const [deptReport, setDeptReport] = useState([])
  const [employeeReport, setEmployeeReport] = useState([])

  useEffect(() => {
    // Department report data
    const deptData = departments.map((dept) => {
      const assets = getAssetsByDepartment(dept.id)
      const inventory = getInventoryByDepartment(dept.id)
      const totalValue = assets.reduce((sum, a) => sum + (a.value || 0), 0)
      return {
        id: dept.id,
        name: dept.name,
        code: dept.code,
        fixedAssets: assets.length,
        inventoryItems: inventory.length,
        totalValue,
      }
    })
    setDeptReport(deptData)

    // Employee report data (for selected department)
    const deptEmployees = getEmployeesByDepartment(selectedDepartment?.id)
    const empData = deptEmployees.map((emp) => {
      const assets = getAssetsByEmployee(emp.id)
      const inventory = getInventoryByEmployee(emp.id)
      const totalValue = assets.reduce((sum, a) => sum + (a.value || 0), 0)
      return {
        id: emp.id,
        name: emp.name,
        position: emp.position,
        fixedAssets: assets.length,
        inventoryItems: inventory.length,
        totalValue,
      }
    })
    setEmployeeReport(empData)
  }, [selectedDepartment, departments])

  const handleExport = (reportType) => {
    // UI only - in real app, this would call the API
    console.log(`Exporting ${reportType} report...`)
    alert(`Export ${reportType} report - This would download a file in production.`)
  }

  const chartData = tabValue === 0 ? deptReport : employeeReport

  return (
    <Box>
      <PageHeader title="Reports" subtitle="View and export asset reports" breadcrumbs={["Home", "Reports"]} />

      <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ mb: 2 }}>
        <Tab icon={<BusinessIcon />} iconPosition="start" label="By Department" />
        <Tab icon={<PersonIcon />} iconPosition="start" label="By Employee" />
      </Tabs>

      {/* Department Report */}
      <TabPanel value={tabValue} index={0}>
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
              <Typography variant="h6" fontWeight={600}>
                Assets by Department
              </Typography>
              <Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => handleExport("department")}>
                Export
              </Button>
            </Box>

            <Box sx={{ height: 300, mb: 3 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptReport}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid #E0E0E0",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="fixedAssets" name="Fixed Assets" fill="#C41E3A" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="inventoryItems" name="Inventory Items" fill="#E8919F" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#F8F9FA" }}>
                    <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Code</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 600 }}>
                      Fixed Assets
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 600 }}>
                      Inventory Items
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>
                      Total Value
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {deptReport.map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <BusinessIcon fontSize="small" color="action" />
                          {row.name}
                        </Box>
                      </TableCell>
                      <TableCell>{row.code}</TableCell>
                      <TableCell align="center">
                        <Chip label={row.fixedAssets} size="small" color="primary" variant="outlined" />
                      </TableCell>
                      <TableCell align="center">
                        <Chip label={row.inventoryItems} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell align="right">${row.totalValue.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                  <TableRow sx={{ bgcolor: "#F8F9FA" }}>
                    <TableCell colSpan={2} sx={{ fontWeight: 600 }}>
                      Total
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 600 }}>
                      {deptReport.reduce((sum, r) => sum + r.fixedAssets, 0)}
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 600 }}>
                      {deptReport.reduce((sum, r) => sum + r.inventoryItems, 0)}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>
                      ${deptReport.reduce((sum, r) => sum + r.totalValue, 0).toLocaleString()}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </TabPanel>

      {/* Employee Report */}
      <TabPanel value={tabValue} index={1}>
        <Card>
          <CardContent>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
              <Typography variant="h6" fontWeight={600}>
                Assets by Employee ({selectedDepartment?.name})
              </Typography>
              <Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => handleExport("employee")}>
                Export
              </Button>
            </Box>

            <Box sx={{ height: 300, mb: 3 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={employeeReport} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={120} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid #E0E0E0",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="fixedAssets" name="Fixed Assets" fill="#C41E3A" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="inventoryItems" name="Inventory Items" fill="#E8919F" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#F8F9FA" }}>
                    <TableCell sx={{ fontWeight: 600 }}>Employee</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Position</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 600 }}>
                      Fixed Assets
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 600 }}>
                      Inventory Items
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>
                      Total Value
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {employeeReport.map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <Avatar sx={{ width: 28, height: 28, fontSize: 12, bgcolor: "primary.main" }}>
                            {row.name.charAt(0)}
                          </Avatar>
                          {row.name}
                        </Box>
                      </TableCell>
                      <TableCell>{row.position}</TableCell>
                      <TableCell align="center">
                        <Chip label={row.fixedAssets} size="small" color="primary" variant="outlined" />
                      </TableCell>
                      <TableCell align="center">
                        <Chip label={row.inventoryItems} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell align="right">${row.totalValue.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                  {employeeReport.length > 0 && (
                    <TableRow sx={{ bgcolor: "#F8F9FA" }}>
                      <TableCell colSpan={2} sx={{ fontWeight: 600 }}>
                        Total
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600 }}>
                        {employeeReport.reduce((sum, r) => sum + r.fixedAssets, 0)}
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600 }}>
                        {employeeReport.reduce((sum, r) => sum + r.inventoryItems, 0)}
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>
                        ${employeeReport.reduce((sum, r) => sum + r.totalValue, 0).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </TabPanel>
    </Box>
  )
}
