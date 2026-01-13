"use client"

import { useState } from "react"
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
import { mockSubDepartments } from "../../data/mockData"

export default function SubDepartmentsSettings() {
  const { departments } = useApp()
  const [subDepartments, setSubDepartments] = useState(mockSubDepartments)
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({ name: "", code: "", departmentId: "" })
  const [errors, setErrors] = useState({})

  const getDepartmentName = (deptId) => departments.find((d) => d.id === deptId)?.name || "Unknown"

  const columns = [
    { id: "name", label: "SubDepartment Name", minWidth: 200 },
    { id: "code", label: "Code", minWidth: 120 },
    {
      id: "departmentId",
      label: "Parent Department",
      minWidth: 180,
      render: (value) => <Chip label={getDepartmentName(value)} size="small" variant="outlined" />,
    },
  ]

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ name: "", code: "", departmentId: "" })
    setErrors({})
    setFormOpen(true)
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormData({ name: item.name, code: item.code, departmentId: item.departmentId })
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
    if (!formData.code.trim()) newErrors.code = "Code is required"
    if (!formData.departmentId) newErrors.departmentId = "Department is required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (!validateForm()) return

    if (editingItem) {
      setSubDepartments(subDepartments.map((s) => (s.id === editingItem.id ? { ...s, ...formData } : s)))
    } else {
      const newId = Math.max(...subDepartments.map((s) => s.id)) + 1
      setSubDepartments([...subDepartments, { id: newId, ...formData }])
    }
    setFormOpen(false)
  }

  const handleConfirmDelete = () => {
    setSubDepartments(subDepartments.filter((s) => s.id !== editingItem.id))
    setDeleteOpen(false)
  }

  return (
    <Box>
      <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleAdd}>
          Add SubDepartment
        </Button>
      </Box>

      <DataTable
        columns={columns}
        data={subDepartments}
        searchPlaceholder="Search subdepartments..."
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
        emptyMessage="No subdepartments found"
      />

      {/* Form Dialog */}
      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>{editingItem ? "Edit SubDepartment" : "Add SubDepartment"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="SubDepartment Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={!!errors.name}
                helperText={errors.name}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                error={!!errors.code}
                helperText={errors.code}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth error={!!errors.departmentId}>
                <InputLabel>Parent Department</InputLabel>
                <Select
                  value={formData.departmentId}
                  label="Parent Department"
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
            {editingItem ? "Save Changes" : "Add SubDepartment"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteOpen}
        title="Delete SubDepartment"
        message={`Are you sure you want to delete "${editingItem?.name}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </Box>
  )
}
