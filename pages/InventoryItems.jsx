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
import LinearProgress from "@mui/material/LinearProgress"
import VisibilityIcon from "@mui/icons-material/Visibility"
import WarningIcon from "@mui/icons-material/Warning"
import PageHeader from "../components/common/PageHeader"
import DataTable from "../components/common/DataTable"
import { useApp } from "../context/AppContext"
import { getInventoryByDepartment, getEmployeeById } from "../data/mockData"

export default function InventoryItems() {
  const { selectedDepartment } = useApp()
  const [items, setItems] = useState([])
  const [selectedItem, setSelectedItem] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  useEffect(() => {
    const deptInventory = getInventoryByDepartment(selectedDepartment?.id)
    const enrichedItems = deptInventory.map((item) => ({
      ...item,
      employeeName: getEmployeeById(item.assignedEmployeeId)?.name || "Unassigned",
      stockStatus: item.quantity <= item.minStock ? "Low" : "Normal",
    }))
    setItems(enrichedItems)
  }, [selectedDepartment])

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
          <Typography variant="body2">{value}</Typography>
          {row.stockStatus === "Low" && (
            <Tooltip title={`Below minimum stock (${row.minStock})`}>
              <WarningIcon fontSize="small" color="warning" />
            </Tooltip>
          )}
        </Box>
      ),
    },
    { id: "employeeName", label: "Assigned To", minWidth: 150 },
    {
      id: "stockStatus",
      label: "Status",
      minWidth: 100,
      render: (value) => <Chip label={value} size="small" color={value === "Low" ? "warning" : "success"} />,
    },
  ]

  const handleViewDetails = (item) => {
    setSelectedItem(item)
    setDetailsOpen(true)
  }

  const getStockPercentage = (quantity, minStock) => {
    const max = minStock * 3 // Assume max is 3x min stock
    return Math.min((quantity / max) * 100, 100)
  }

  const lowStockCount = items.filter((i) => i.stockStatus === "Low").length

  return (
    <Box>
      <PageHeader
        title="Inventory Items"
        subtitle="View consumable inventory items"
        breadcrumbs={["Assets", "Inventory Items"]}
        action={
          lowStockCount > 0 && (
            <Chip
              icon={<WarningIcon />}
              label={`${lowStockCount} low stock items`}
              color="warning"
              variant="outlined"
            />
          )
        }
      />

      <DataTable
        columns={columns}
        data={items}
        searchPlaceholder="Search inventory..."
        onRowClick={handleViewDetails}
        actions={(row) => (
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
        )}
        emptyMessage="No inventory items found in this department"
      />

      {/* Item Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Inventory Item Details</DialogTitle>
        <DialogContent dividers>
          {selectedItem && (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" color="primary.main" gutterBottom>
                  {selectedItem.name}
                </Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Inventory Number
                </Typography>
                <Typography variant="body1">{selectedItem.inventoryNumber}</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Unit
                </Typography>
                <Typography variant="body1">{selectedItem.unit}</Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="caption" color="text.secondary">
                  Stock Level
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
                  <Box sx={{ flexGrow: 1 }}>
                    <LinearProgress
                      variant="determinate"
                      value={getStockPercentage(selectedItem.quantity, selectedItem.minStock)}
                      color={selectedItem.stockStatus === "Low" ? "warning" : "primary"}
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Box>
                  <Typography variant="body2" fontWeight={500}>
                    {selectedItem.quantity} / {selectedItem.minStock * 3}
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  Minimum stock level: {selectedItem.minStock}
                </Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Current Quantity
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {selectedItem.quantity} {selectedItem.unit}(s)
                </Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Status
                </Typography>
                <Box sx={{ mt: 0.5 }}>
                  <Chip
                    label={selectedItem.stockStatus}
                    size="small"
                    color={selectedItem.stockStatus === "Low" ? "warning" : "success"}
                  />
                </Box>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="caption" color="text.secondary">
                  Assigned Employee
                </Typography>
                <Typography variant="body1">{selectedItem.employeeName}</Typography>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDetailsOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
