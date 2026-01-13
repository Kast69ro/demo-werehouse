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
import Grid from "@mui/material/Grid"
import AddIcon from "@mui/icons-material/Add"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import DataTable from "../common/DataTable"
import ConfirmDialog from "../common/ConfirmDialog"
import { useApp } from "../../context/AppContext"

export default function DepartmentsSettings() {
  const { departments, setDepartments } = useApp()
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({ name: "", code: "" })
  const [errors, setErrors] = useState({})

  const columns = [
    { id: "name", label: "Department Name", minWidth: 200 },
    { id: "code", label: "Code", minWidth: 120 },
  ]

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ name: "", code: "" })
    setErrors({})
    setFormOpen(true)
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormData({ name: item.name, code: item.code })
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
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (!validateForm()) return

    if (editingItem) {
      setDepartments(departments.map((d) => (d.id === editingItem.id ? { ...d, ...formData } : d)))
    } else {
      const newId = Math.max(...departments.map((d) => d.id)) + 1
      setDepartments([...departments, { id: newId, ...formData }])
    }
    setFormOpen(false)
  }

  const handleConfirmDelete = () => {
    setDepartments(departments.filter((d) => d.id !== editingItem.id))
    setDeleteOpen(false)
  }

  return (
    <Box>
      <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleAdd}>
          Add Department
        </Button>
      </Box>

      <DataTable
        columns={columns}
        data={departments}
        searchPlaceholder="Search departments..."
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
        emptyMessage="No departments found"
      />

      {/* Form Dialog */}
      <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>{editingItem ? "Edit Department" : "Add Department"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Department Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={!!errors.name}
                helperText={errors.name}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                error={!!errors.code}
                helperText={errors.code}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setFormOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {editingItem ? "Save Changes" : "Add Department"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteOpen}
        title="Delete Department"
        message={`Are you sure you want to delete "${editingItem?.name}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </Box>
  )
}
