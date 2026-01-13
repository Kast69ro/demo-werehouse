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
import WarningIcon from "@mui/icons-material/Warning"
import DataTable from "../common/DataTable"
import ConfirmDialog from "../common/ConfirmDialog"
import { useApp } from "../../context/AppContext"
import { mockInventoryItems, mockEmployees } from "../../data/mockData"

const UNITS = ["Piece", "Pack", "Box", "Bottle", "Ream", "Set"]

export default function InventorySettings() {
  const { departments, selectedDepartment } = useApp()
  const [items, setItems] = useState([])
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    inventoryNumber: "",
    unit: "",
    quantity: "",
    minStock: "",
    assignedEmployeeId: "",
    departmentId: "",
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const filtered = mockInventoryItems.filter((i) => i.departmentId === selectedDepartment?.id)
    const enriched = filtered.map((item) => ({
      ...item,
      employeeName: mockEmployees.find((e) => e.id === item.assignedEmployeeId)?.name || "Unassigned",
      stockStatus: item.quantity <= item.minStock ? "Low" : "Normal",
    }))
    setItems(enriched)
  }, [selectedDepartment])

  const departmentEmployees = mockEmployees.filter((e) => e.departmentId === selectedDepartment?.id)

  const columns = [
    { id: "name", label: "Item Name", minWidth: 180 },
    { id: "inventoryNumber", label: "Inventory #", minWidth: 120 },
    { id: "unit", label: "Unit", minWidth: 80 },
    {
      id: "quantity",
      label: "Quantity",
      minWidth: 120,
      render: (value, row) => (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {value}
          {row.stockStatus === "Low" && (
            <Tooltip title={`Below minimum stock (${row.minStock})`}>
              <WarningIcon fontSize="small" color="warning" />
            </Tooltip>
          )}
        </Box>
      ),
    },
    { id: "minStock", label: "Min Stock", minWidth: 100 },
    { id: "employeeName", label: "Assigned To", minWidth: 150 },
    {
      id: "stockStatus",
      label: "Status",
      minWidth: 100,
      render: (value) => <Chip label={value} size="small" color={value === "Low" ? "warning" : "success"} />,
    },
  ]

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({
      name: "",
      inventoryNumber: "",
      unit: "",
      quantity: "",
      minStock: "",
      assignedEmployeeId: "",
      departmentId: selectedDepartment?.id || "",
    })
    setErrors({})
    setFormOpen(true)
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      inventoryNumber: item.inventoryNumber,
      unit: item.unit,
      quantity: item.quantity,
      minStock: item.minStock,
      assignedEmployeeId: item.assignedEmployeeId,
      departmentId: item.departmentId,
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
    if (!formData.unit) newErrors.unit = "Unit is required"
    if (!formData.quantity) newErrors.quantity = "Quantity is required"
    if (!formData.departmentId) newErrors.departmentId = "Department is required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (!validateForm()) return

    const quantity = Number(formData.quantity) || 0
    const minStock = Number(formData.minStock) || 0
    const itemData = {
      ...formData,
      quantity,
      minStock,
      employeeName: mockEmployees.find((e) => e.id === formData.assignedEmployeeId)?.name || "Unassigned",
      stockStatus: quantity <= minStock ? "Low" : "Normal",
    }

    if (editingItem) {
      setItems(items.map((i) => (i.id === editingItem.id ? { ...i, ...itemData } : i)))
    } else {
      const newId = Math.max(...mockInventoryItems.map((i) => i.id), ...items.map((i) => i.id)) + 1
      setItems([...items, { id: newId, ...itemData }])
    }
    setFormOpen(false)
  }

  const handleConfirmDelete = () => {
    setItems(items.filter((i) => i.id !== editingItem.id))
    setDeleteOpen(false)
  }

  return (
    <Box>
      <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleAdd}>
          Add Inventory Item
        </Button>
      </Box>

      <DataTable
        columns={columns}
        data={items}
        searchPlaceholder="Search inventory..."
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
        emptyMessage="No inventory items found"
      />

      {/* Form Dialog */}
      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>{editingItem ? "Edit Inventory Item" : "Add Inventory Item"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Item Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={!!errors.name}
                helperText={errors.name}
              />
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
              <FormControl fullWidth error={!!errors.unit}>
                <InputLabel>Unit</InputLabel>
                <Select
                  value={formData.unit}
                  label="Unit"
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                >
                  {UNITS.map((unit) => (
                    <MenuItem key={unit} value={unit}>
                      {unit}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Quantity"
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                error={!!errors.quantity}
                helperText={errors.quantity}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Minimum Stock Level"
                type="number"
                value={formData.minStock}
                onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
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
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setFormOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {editingItem ? "Save Changes" : "Add Item"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteOpen}
        title="Delete Inventory Item"
        message={`Are you sure you want to delete "${editingItem?.name}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </Box>
  )
}
