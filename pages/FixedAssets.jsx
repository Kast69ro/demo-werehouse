"use client"

import { useState, useEffect } from "react"
import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import IconButton from "@mui/material/IconButton"
import Tooltip from "@mui/material/Tooltip"
import Dialog from "@mui/material/Dialog"
import DialogTitle from "@mui/material/DialogTitle"
import DialogContent from "@mui/material/DialogContent"
import DialogActions from "@mui/material/DialogActions"
import Button from "@mui/material/Button"
import Grid from "@mui/material/Grid"
import Typography from "@mui/material/Typography"
import Divider from "@mui/material/Divider"
import FormControl from "@mui/material/FormControl"
import InputLabel from "@mui/material/InputLabel"
import Select from "@mui/material/Select"
import MenuItem from "@mui/material/MenuItem"
import TextField from "@mui/material/TextField"
import VisibilityIcon from "@mui/icons-material/Visibility"
import SwapHorizIcon from "@mui/icons-material/SwapHoriz"
import PageHeader from "../components/common/PageHeader"
import DataTable from "../components/common/DataTable"
import { useApp } from "../context/AppContext"
import { getAssetsByDepartment, getEmployeeById, getEmployeesByDepartment } from "../data/mockData"

export default function FixedAssets() {
  const { selectedDepartment } = useApp()
  const [assets, setAssets] = useState([])
  const [selectedAsset, setSelectedAsset] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [transferOpen, setTransferOpen] = useState(false)
  const [transferTo, setTransferTo] = useState("")
  const [transferNotes, setTransferNotes] = useState("")

  useEffect(() => {
    const deptAssets = getAssetsByDepartment(selectedDepartment?.id)
    const enrichedAssets = deptAssets.map((asset) => ({
      ...asset,
      employeeName: getEmployeeById(asset.assignedEmployeeId)?.name || "Unassigned",
    }))
    setAssets(enrichedAssets)
  }, [selectedDepartment])

  const columns = [
    { id: "name", label: "Asset Name", minWidth: 180 },
    { id: "inventoryNumber", label: "Inventory #", minWidth: 120 },
    { id: "serialNumber", label: "Serial #", minWidth: 130 },
    { id: "category", label: "Category", minWidth: 100 },
    { id: "employeeName", label: "Assigned To", minWidth: 150 },
    {
      id: "acquisitionDate",
      label: "Acquired",
      minWidth: 100,
    },
    {
      id: "status",
      label: "Status",
      minWidth: 100,
      render: (value) => <Chip label={value} size="small" color={value === "Active" ? "success" : "default"} />,
    },
  ]

  const handleViewDetails = (asset) => {
    setSelectedAsset(asset)
    setDetailsOpen(true)
  }

  const handleOpenTransfer = (asset) => {
    setSelectedAsset(asset)
    setTransferTo("")
    setTransferNotes("")
    setTransferOpen(true)
  }

  const handleTransfer = () => {
    // In real app, this would call the API
    console.log("Transfer asset:", selectedAsset?.id, "to employee:", transferTo)
    setTransferOpen(false)
    // Refresh assets after transfer
  }

  const departmentEmployees = getEmployeesByDepartment(selectedDepartment?.id)

  return (
    <Box>
      <PageHeader
        title="Fixed Assets"
        subtitle="View and manage fixed assets assigned to your department"
        breadcrumbs={["Assets", "Fixed Assets"]}
      />

      <DataTable
        columns={columns}
        data={assets}
        searchPlaceholder="Search assets..."
        onRowClick={handleViewDetails}
        actions={(row) => (
          <Box sx={{ display: "flex", gap: 0.5 }}>
            <Tooltip title="View Details">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation()
                  handleViewDetails(row)
                }}
              >
                <VisibilityIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Transfer Asset">
              <IconButton
                size="small"
                color="primary"
                onClick={(e) => {
                  e.stopPropagation()
                  handleOpenTransfer(row)
                }}
              >
                <SwapHorizIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
        emptyMessage="No fixed assets found in this department"
      />

      {/* Asset Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Asset Details</DialogTitle>
        <DialogContent dividers>
          {selectedAsset && (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" color="primary.main" gutterBottom>
                  {selectedAsset.name}
                </Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Inventory Number
                </Typography>
                <Typography variant="body1">{selectedAsset.inventoryNumber}</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Serial Number
                </Typography>
                <Typography variant="body1">{selectedAsset.serialNumber}</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Category
                </Typography>
                <Typography variant="body1">{selectedAsset.category}</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Status
                </Typography>
                <Typography variant="body1">
                  <Chip label={selectedAsset.status} size="small" color="success" />
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Divider sx={{ my: 1 }} />
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Assigned Employee
                </Typography>
                <Typography variant="body1">{selectedAsset.employeeName}</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Acquisition Date
                </Typography>
                <Typography variant="body1">{selectedAsset.acquisitionDate}</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Value
                </Typography>
                <Typography variant="body1">${selectedAsset.value?.toLocaleString()}</Typography>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDetailsOpen(false)}>Close</Button>
          <Button
            variant="contained"
            startIcon={<SwapHorizIcon />}
            onClick={() => {
              setDetailsOpen(false)
              handleOpenTransfer(selectedAsset)
            }}
          >
            Transfer Asset
          </Button>
        </DialogActions>
      </Dialog>

      {/* Transfer Dialog */}
      <Dialog open={transferOpen} onClose={() => setTransferOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Transfer Asset</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Transfer "{selectedAsset?.name}" to another employee
            </Typography>
            <FormControl fullWidth sx={{ mt: 2, mb: 2 }}>
              <InputLabel>Transfer To</InputLabel>
              <Select value={transferTo} label="Transfer To" onChange={(e) => setTransferTo(e.target.value)}>
                {departmentEmployees
                  .filter((emp) => emp.id !== selectedAsset?.assignedEmployeeId)
                  .map((emp) => (
                    <MenuItem key={emp.id} value={emp.id}>
                      {emp.name} - {emp.position}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Notes"
              multiline
              rows={3}
              value={transferNotes}
              onChange={(e) => setTransferNotes(e.target.value)}
              placeholder="Reason for transfer..."
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setTransferOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleTransfer} disabled={!transferTo}>
            Confirm Transfer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
