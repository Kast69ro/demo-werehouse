"use client"

import { useState, useEffect } from "react"
import Box from "@mui/material/Box"
import IconButton from "@mui/material/IconButton"
import Tooltip from "@mui/material/Tooltip"
import Dialog from "@mui/material/Dialog"
import DialogTitle from "@mui/material/DialogTitle"
import DialogContent from "@mui/material/DialogContent"
import DialogActions from "@mui/material/DialogActions"
import Button from "@mui/material/Button"
import Typography from "@mui/material/Typography"
import Divider from "@mui/material/Divider"
import Avatar from "@mui/material/Avatar"
import Tabs from "@mui/material/Tabs"
import Tab from "@mui/material/Tab"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemText from "@mui/material/ListItemText"
import ListItemIcon from "@mui/material/ListItemIcon"
import Chip from "@mui/material/Chip"
import VisibilityIcon from "@mui/icons-material/Visibility"
import EmailIcon from "@mui/icons-material/Email"
import PhoneIcon from "@mui/icons-material/Phone"
import ComputerIcon from "@mui/icons-material/Computer"
import CategoryIcon from "@mui/icons-material/Category"
import PageHeader from "../components/common/PageHeader"
import DataTable from "../components/common/DataTable"
import { useApp } from "../context/AppContext"
import { getEmployeesByDepartment, getAssetsByEmployee, getInventoryByEmployee } from "../data/mockData"

function TabPanel({ children, value, index }) {
  return (
    <Box role="tabpanel" hidden={value !== index} sx={{ pt: 2 }}>
      {value === index && children}
    </Box>
  )
}

export default function Employees() {
  const { selectedDepartment } = useApp()
  const [employees, setEmployees] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [tabValue, setTabValue] = useState(0)
  const [employeeAssets, setEmployeeAssets] = useState([])
  const [employeeInventory, setEmployeeInventory] = useState([])

  useEffect(() => {
    const deptEmployees = getEmployeesByDepartment(selectedDepartment?.id)
    const enrichedEmployees = deptEmployees.map((emp) => ({
      ...emp,
      assetsCount: getAssetsByEmployee(emp.id).length,
      inventoryCount: getInventoryByEmployee(emp.id).length,
    }))
    setEmployees(enrichedEmployees)
  }, [selectedDepartment])

  const columns = [
    {
      id: "name",
      label: "Employee",
      minWidth: 200,
      render: (value, row) => (
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ bgcolor: "primary.main", width: 32, height: 32, fontSize: 14 }}>{value?.charAt(0)}</Avatar>
          <Box>
            <Typography variant="body2" fontWeight={500}>
              {value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {row.position}
            </Typography>
          </Box>
        </Box>
      ),
    },
    { id: "email", label: "Email", minWidth: 180 },
    { id: "phone", label: "Phone", minWidth: 140 },
    {
      id: "assetsCount",
      label: "Fixed Assets",
      minWidth: 100,
      align: "center",
      render: (value) => <Chip label={value} size="small" variant="outlined" />,
    },
    {
      id: "inventoryCount",
      label: "Inventory",
      minWidth: 100,
      align: "center",
      render: (value) => <Chip label={value} size="small" variant="outlined" />,
    },
  ]

  const handleViewProfile = (employee) => {
    setSelectedEmployee(employee)
    setEmployeeAssets(getAssetsByEmployee(employee.id))
    setEmployeeInventory(getInventoryByEmployee(employee.id))
    setTabValue(0)
    setProfileOpen(true)
  }

  return (
    <Box>
      <PageHeader
        title="Employees"
        subtitle="View employees and their assigned assets"
        breadcrumbs={["Home", "Employees"]}
      />

      <DataTable
        columns={columns}
        data={employees}
        searchPlaceholder="Search employees..."
        onRowClick={handleViewProfile}
        actions={(row) => (
          <Tooltip title="View Profile">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation()
                handleViewProfile(row)
              }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
        emptyMessage="No employees found in this department"
      />

      {/* Employee Profile Dialog */}
      <Dialog open={profileOpen} onClose={() => setProfileOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Employee Profile</DialogTitle>
        <DialogContent dividers>
          {selectedEmployee && (
            <Box>
              {/* Header */}
              <Box sx={{ display: "flex", gap: 3, mb: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    fontSize: 32,
                    bgcolor: "primary.main",
                  }}
                >
                  {selectedEmployee.name?.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="h5" fontWeight={600}>
                    {selectedEmployee.name}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {selectedEmployee.position}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                      <EmailIcon fontSize="small" color="action" />
                      <Typography variant="body2">{selectedEmployee.email}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                      <PhoneIcon fontSize="small" color="action" />
                      <Typography variant="body2">{selectedEmployee.phone}</Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>

              <Divider />

              {/* Tabs */}
              <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ mt: 2 }}>
                <Tab label={`Fixed Assets (${employeeAssets.length})`} />
                <Tab label={`Inventory (${employeeInventory.length})`} />
              </Tabs>

              <TabPanel value={tabValue} index={0}>
                {employeeAssets.length > 0 ? (
                  <List>
                    {employeeAssets.map((asset) => (
                      <ListItem
                        key={asset.id}
                        sx={{
                          bgcolor: "#F8F9FA",
                          borderRadius: 2,
                          mb: 1,
                        }}
                      >
                        <ListItemIcon>
                          <ComputerIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={asset.name} secondary={`${asset.inventoryNumber} · ${asset.category}`} />
                        <Chip label={asset.status} size="small" color="success" />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Box sx={{ py: 4, textAlign: "center" }}>
                    <Typography color="text.secondary">No fixed assets assigned</Typography>
                  </Box>
                )}
              </TabPanel>

              <TabPanel value={tabValue} index={1}>
                {employeeInventory.length > 0 ? (
                  <List>
                    {employeeInventory.map((item) => (
                      <ListItem
                        key={item.id}
                        sx={{
                          bgcolor: "#F8F9FA",
                          borderRadius: 2,
                          mb: 1,
                        }}
                      >
                        <ListItemIcon>
                          <CategoryIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={item.name} secondary={`${item.inventoryNumber} · ${item.unit}`} />
                        <Chip label={`Qty: ${item.quantity}`} size="small" variant="outlined" />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Box sx={{ py: 4, textAlign: "center" }}>
                    <Typography color="text.secondary">No inventory items assigned</Typography>
                  </Box>
                )}
              </TabPanel>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setProfileOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
