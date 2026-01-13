"use client"

import { useState } from "react"
import Box from "@mui/material/Box"
import Drawer from "@mui/material/Drawer"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import Collapse from "@mui/material/Collapse"
import IconButton from "@mui/material/IconButton"
import Typography from "@mui/material/Typography"
import Divider from "@mui/material/Divider"
import useMediaQuery from "@mui/material/useMediaQuery"
import { useTheme } from "@mui/material/styles"
import DashboardIcon from "@mui/icons-material/Dashboard"
import InventoryIcon from "@mui/icons-material/Inventory"
import ComputerIcon from "@mui/icons-material/Computer"
import CategoryIcon from "@mui/icons-material/Category"
import PeopleIcon from "@mui/icons-material/People"
import SwapHorizIcon from "@mui/icons-material/SwapHoriz"
import AssessmentIcon from "@mui/icons-material/Assessment"
import SettingsIcon from "@mui/icons-material/Settings"
import ExpandLess from "@mui/icons-material/ExpandLess"
import ExpandMore from "@mui/icons-material/ExpandMore"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"
import ChevronRightIcon from "@mui/icons-material/ChevronRight"
import AccountBalanceIcon from "@mui/icons-material/AccountBalance"
import { useApp } from "../../context/AppContext"

const DRAWER_WIDTH = 260
const COLLAPSED_WIDTH = 72

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: DashboardIcon },
  {
    id: "assets",
    label: "Assets",
    icon: InventoryIcon,
    children: [
      { id: "fixed-assets", label: "Fixed Assets", icon: ComputerIcon },
      { id: "inventory-items", label: "Inventory Items", icon: CategoryIcon },
    ],
  },
  { id: "employees", label: "Employees", icon: PeopleIcon },
  { id: "transactions", label: "Asset Transactions", icon: SwapHorizIcon },
  { id: "reports", label: "Reports", icon: AssessmentIcon },
]

export default function Sidebar() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  const { isAdmin, sidebarOpen, setSidebarOpen, currentPage, setCurrentPage } = useApp()
  const [assetsOpen, setAssetsOpen] = useState(true)

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId)
    if (isMobile) {
      setSidebarOpen(false)
    }
  }

  const toggleAssets = () => {
    setAssetsOpen(!assetsOpen)
  }

  const drawerContent = (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Header */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: sidebarOpen ? "space-between" : "center",
          minHeight: 64,
        }}
      >
        {sidebarOpen && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AccountBalanceIcon sx={{ color: "primary.main", fontSize: 32 }} />
            <Typography variant="h6" fontWeight={700} color="primary.main">
              BankAssets
            </Typography>
          </Box>
        )}
        <IconButton onClick={() => setSidebarOpen(!sidebarOpen)} size="small">
          {sidebarOpen ? <ChevronLeftIcon /> : <ChevronRightIcon />}
        </IconButton>
      </Box>

      <Divider />

      {/* Navigation */}
      <List sx={{ flexGrow: 1, px: 1, py: 2 }}>
        {menuItems.map((item) => {
          if (item.children) {
            return (
              <Box key={item.id}>
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={toggleAssets}
                    sx={{
                      borderRadius: 2,
                      mb: 0.5,
                      justifyContent: sidebarOpen ? "initial" : "center",
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: sidebarOpen ? 40 : "auto",
                        justifyContent: "center",
                      }}
                    >
                      <item.icon />
                    </ListItemIcon>
                    {sidebarOpen && (
                      <>
                        <ListItemText primary={item.label} />
                        {assetsOpen ? <ExpandLess /> : <ExpandMore />}
                      </>
                    )}
                  </ListItemButton>
                </ListItem>
                {sidebarOpen && (
                  <Collapse in={assetsOpen} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {item.children.map((child) => (
                        <ListItem key={child.id} disablePadding>
                          <ListItemButton
                            onClick={() => handleNavClick(child.id)}
                            selected={currentPage === child.id}
                            sx={{
                              pl: 4,
                              borderRadius: 2,
                              mb: 0.5,
                              "&.Mui-selected": {
                                bgcolor: "primary.light",
                                color: "primary.dark",
                                "&:hover": {
                                  bgcolor: "primary.light",
                                },
                              },
                            }}
                          >
                            <ListItemIcon sx={{ minWidth: 40 }}>
                              <child.icon
                                sx={{
                                  color: currentPage === child.id ? "primary.dark" : "inherit",
                                }}
                              />
                            </ListItemIcon>
                            <ListItemText primary={child.label} />
                          </ListItemButton>
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                )}
              </Box>
            )
          }

          return (
            <ListItem key={item.id} disablePadding>
              <ListItemButton
                onClick={() => handleNavClick(item.id)}
                selected={currentPage === item.id}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  justifyContent: sidebarOpen ? "initial" : "center",
                  "&.Mui-selected": {
                    bgcolor: "primary.light",
                    color: "primary.dark",
                    "&:hover": {
                      bgcolor: "primary.light",
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: sidebarOpen ? 40 : "auto",
                    justifyContent: "center",
                    color: currentPage === item.id ? "primary.dark" : "inherit",
                  }}
                >
                  <item.icon />
                </ListItemIcon>
                {sidebarOpen && <ListItemText primary={item.label} />}
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>

      {/* Settings (Admin only) */}
      {isAdmin && (
        <>
          <Divider />
          <List sx={{ px: 1, py: 1 }}>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => handleNavClick("settings")}
                selected={currentPage === "settings"}
                sx={{
                  borderRadius: 2,
                  justifyContent: sidebarOpen ? "initial" : "center",
                  "&.Mui-selected": {
                    bgcolor: "primary.light",
                    color: "primary.dark",
                    "&:hover": {
                      bgcolor: "primary.light",
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: sidebarOpen ? 40 : "auto",
                    justifyContent: "center",
                    color: currentPage === "settings" ? "primary.dark" : "inherit",
                  }}
                >
                  <SettingsIcon />
                </ListItemIcon>
                {sidebarOpen && <ListItemText primary="Settings" />}
              </ListItemButton>
            </ListItem>
          </List>
        </>
      )}
    </Box>
  )

  return (
    <Drawer
      variant={isMobile ? "temporary" : "permanent"}
      open={isMobile ? sidebarOpen : true}
      onClose={() => setSidebarOpen(false)}
      sx={{
        width: sidebarOpen ? DRAWER_WIDTH : COLLAPSED_WIDTH,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: sidebarOpen ? DRAWER_WIDTH : COLLAPSED_WIDTH,
          boxSizing: "border-box",
          borderRight: "1px solid #E0E0E0",
          transition: "width 0.3s ease",
          overflowX: "hidden",
        },
      }}
    >
      {drawerContent}
    </Drawer>
  )
}
