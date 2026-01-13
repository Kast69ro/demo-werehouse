"use client"

import { useState, useEffect } from "react"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import IconButton from "@mui/material/IconButton"
import Tooltip from "@mui/material/Tooltip"
import Dialog from "@mui/material/Dialog"
import DialogTitle from "@mui/material/DialogTitle"
import DialogContent from "@mui/material/DialogContent"
import DialogActions from "@mui/material/DialogActions"
import TextField from "@mui/material/TextField"
import FormControl from "@mui/material/FormControl"
import InputLabel from "@mui/material/InputLabel"
import Select from "@mui/material/Select"
import MenuItem from "@mui/material/MenuItem"
import Grid from "@mui/material/Grid"
import Chip from "@mui/material/Chip"
import AddIcon from "@mui/icons-material/Add"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import DataTable from "../common/DataTable"
import ConfirmDialog from "../common/ConfirmDialog"
import { useApp } from "../../context/AppContext"
import { mockFixedAssets, mockEmployees } from "../../data/mockData"

const CATEGORIES = ["Computer", "Laptop", "Monitor", "Printer", "Phone", "Furniture", "Other"]

export default function FixedAssetsSettings() {
  const { departments, selectedDepartment } = useApp()
  const [assets, setAssets] = useState([])
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    inventoryNumber: "",
    serialNumber: "",
    category: "",
    assignedEmployeeId: "",
    acquisitionDate: "",
    value: "",
    departmentId: "",
    status: "Active",
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const filtered = mockFixedAssets.filter((a) => a.departmentId === selectedDepartment?.id)
    const enriched = filtered.map((asset) => ({
      ...asset,
      employeeName: mockEmployees.find((e) => e.id === asset.assignedEmployeeId)?.name || "Unassigned",
    }))
    setAssets(enriched)
  }, [selectedDepartment])

  const departmentEmployees = mockEmployees.filter((e) => e.departmentId === selectedDepartment?.id)

  const columns = [
    { id: "name", label: "Asset Name", minWidth: 180 },
    { id: "inventoryNumber", label: "Inventory #", minWidth: 120 },
    { id: "serialNumber", label: "Serial #", minWidth: 130 },
    {
      id: "category",
      label: "Category",
      minWidth: 100,
      render: (value) => <Chip label={value} size="small" variant="outlined" />,
    },
    { id: "employeeName", label: "Assigned To", minWidth: 150 },
    {
      id: "value",
      label: "Value",
      minWidth: 100,
      render: (value) => `$${value?.toLocaleString() || 0}`,
    },
    {
      id: "status",
      label: "Status",
      minWidth: 100,
      render: (value) => <Chip label={value} size="small" color={value === "Active" ? "success" : "default"} />,
    },
  ]

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({
      name: "",
      inventoryNumber: "",
      serialNumber: "",
      category: "",
      assignedEmployeeId: "",
      acquisitionDate: new Date().toISOString().split("T")[0],
      value: "",
      departmentId: selectedDepartment?.id || "",
      status: "Active",
    })
    setErrors({})
    setFormOpen(true)
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      inventoryNumber: item.inventoryNumber,
      serialNumber: item.serialNumber,
      category: item.category,
      assignedEmployeeId: item.assignedEmployeeId,
      acquisitionDate: item.acquisitionDate,
      value: item.value,
      departmentId: item.departmentId,
      status: item.status,
    })
    setErrors({})
    setFormOpen(true)
  }

  const handleDelete = (item) => {
    setEditingItem(item)
    setDeleteOpen(true)
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.inventoryNumber.trim()) newErrors.inventoryNumber = "Inventory number is required"
    if (!formData.category) newErrors.category = "Category is required"
    if (!formData.departmentId) newErrors.departmentId = "Department is required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (!validateForm()) return

    const assetData = {
      ...formData,
      value: Number(formData.value) || 0,
      employeeName: mockEmployees.find((e) => e.id === formData.assignedEmployeeId)?.name || "Unassigned",
    }

    if (editingItem) {
      setAssets(assets.map((a) => (a.id === editingItem.id ? { ...a, ...assetData } : a)))
    } else {
      const newId = Math.max(...mockFixedAssets.map((a) => a.id), ...assets.map((a) => a.id)) + 1
      setAssets([...assets, { id: newId, ...assetData }])
    }
    setFormOpen(false)
  }

  const handleConfirmDelete = () => {
    setAssets(assets.filter((a) => a.id !== editingItem.id))
    setDeleteOpen(false)
  }

  return (
    <Box>
      <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleAdd}>
          Add Fixed Asset
        </Button>
      </Box>

      <DataTable
        columns={columns}
        data={assets}
        searchPlaceholder="Search assets..."
        actions={(row) => (
          <Box sx={{ display: "flex", gap: 0.5 }}>
            <Tooltip title="Edit">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation()
                  handleEdit(row)
                }}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton
                size="small"
                color="error"
                onClick={(e) => {
                  e.stopPropagation()
                  handleDelete(row)
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
        emptyMessage="No fixed assets found"
      />

      {/* Form Dialog */}
      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>{editingItem ? "Edit Fixed Asset" : "Add Fixed Asset"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Asset Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={!!errors.name}
                helperText={errors.name}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth error={!!errors.category}>
                <InputLabel>Category</InputLabel>
                <Select
                  value={formData.category}
                  label="Category"
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {CATEGORIES.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Inventory Number"
                value={formData.inventoryNumber}
                onChange={(e) => setFormData({ ...formData, inventoryNumber: e.target.value })}
                error={!!errors.inventoryNumber}
                helperText={errors.inventoryNumber}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Serial Number"
                value={formData.serialNumber}
                onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Assigned Employee</InputLabel>
                <Select
                  value={formData.assignedEmployeeId}
                  label="Assigned Employee"
                  onChange={(e) => setFormData({ ...formData, assignedEmployeeId: e.target.value })}
                >
                  <MenuItem value="">
                    <em>Unassigned</em>
                  </MenuItem>
                  {departmentEmployees.map((emp) => (
                    <MenuItem key={emp.id} value={emp.id}>
                      {emp.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth error={!!errors.departmentId}>
                <InputLabel>Department</InputLabel>
                <Select
                  value={formData.departmentId}
                  label="Department"
                  onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
                >
                  {departments.map((dept) => (
                    <MenuItem key={dept.id} value={dept.id}>
                      {dept.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Acquisition Date"
                type="date"
                value={formData.acquisitionDate}
                onChange={(e) => setFormData({ ...formData, acquisitionDate: e.target.value })}
                slotProps={{ inputLabel: { shrink: true } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Value ($)"
                type="number"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={formData.status}
                  label="Status"
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                  <MenuItem value="Maintenance">Maintenance</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setFormOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {editingItem ? "Save Changes" : "Add Asset"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteOpen}
        title="Delete Fixed Asset"
        message={`Are you sure you want to delete "${editingItem?.name}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </Box>
  )
}
