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
import Avatar from "@mui/material/Avatar"
import VisibilityIcon from "@mui/icons-material/Visibility"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import PageHeader from "../components/common/PageHeader"
import DataTable from "../components/common/DataTable"
import { useApp } from "../context/AppContext"
import { getTransactionsByDepartment } from "../data/mockData"

export default function Transactions() {
  const { selectedDepartment } = useApp()
  const [transactions, setTransactions] = useState([])
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  useEffect(() => {
    const deptTransactions = getTransactionsByDepartment(selectedDepartment?.id)
    setTransactions(deptTransactions)
  }, [selectedDepartment])

  const columns = [
    {
      id: "assetName",
      label: "Asset",
      minWidth: 200,
    },
    {
      id: "type",
      label: "Type",
      minWidth: 100,
      render: (value) => (
        <Chip label={value} size="small" color={value === "Transfer" ? "primary" : "info"} variant="outlined" />
      ),
    },
    {
      id: "fromEmployeeName",
      label: "From",
      minWidth: 150,
      render: (value) => value || "—",
    },
    {
      id: "toEmployeeName",
      label: "To",
      minWidth: 150,
    },
    {
      id: "date",
      label: "Date",
      minWidth: 120,
    },
  ]

  const handleViewDetails = (transaction) => {
    setSelectedTransaction(transaction)
    setDetailsOpen(true)
  }

  return (
    <Box>
      <PageHeader
        title="Asset Transactions"
        subtitle="View asset transfer and assignment history"
        breadcrumbs={["Home", "Transactions"]}
      />

      <DataTable
        columns={columns}
        data={transactions}
        searchPlaceholder="Search transactions..."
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
        emptyMessage="No transactions found"
      />

      {/* Transaction Details Dialog */}
      <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Transaction Details</DialogTitle>
        <DialogContent dividers>
          {selectedTransaction && (
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="h6" color="primary.main">
                  {selectedTransaction.assetName}
                </Typography>
                <Chip
                  label={selectedTransaction.type}
                  size="small"
                  color={selectedTransaction.type === "Transfer" ? "primary" : "info"}
                  sx={{ mt: 1 }}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Divider />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                    p: 2,
                    bgcolor: "#F8F9FA",
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ textAlign: "center", flex: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      From
                    </Typography>
                    {selectedTransaction.fromEmployeeName ? (
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mt: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: "grey.400", fontSize: 14 }}>
                          {selectedTransaction.fromEmployeeName.charAt(0)}
                        </Avatar>
                        <Typography variant="body2">{selectedTransaction.fromEmployeeName}</Typography>
                      </Box>
                    ) : (
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        New Assignment
                      </Typography>
                    )}
                  </Box>

                  <ArrowForwardIcon color="primary" sx={{ fontSize: 32 }} />

                  <Box sx={{ textAlign: "center", flex: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      To
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mt: 1 }}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: "primary.main", fontSize: 14 }}>
                        {selectedTransaction.toEmployeeName?.charAt(0)}
                      </Avatar>
                      <Typography variant="body2">{selectedTransaction.toEmployeeName}</Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>

              <Grid size={{ xs: 6 }}>
                <Typography variant="caption" color="text.secondary">
                  Transaction Date
                </Typography>
                <Typography variant="body1">{selectedTransaction.date}</Typography>
              </Grid>

              {selectedTransaction.notes && (
                <Grid size={{ xs: 12 }}>
                  <Typography variant="caption" color="text.secondary">
                    Notes
                  </Typography>
                  <Typography variant="body1">{selectedTransaction.notes}</Typography>
                </Grid>
              )}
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
