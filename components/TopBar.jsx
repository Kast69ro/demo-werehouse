"use client"

import AppBar from "@mui/material/AppBar"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import IconButton from "@mui/material/IconButton"
import Box from "@mui/material/Box"
import Avatar from "@mui/material/Avatar"
import Menu from "@mui/material/Menu"
import MenuItem from "@mui/material/MenuItem"
import Select from "@mui/material/Select"
import FormControl from "@mui/material/FormControl"
import Chip from "@mui/material/Chip"
import MenuIcon from "@mui/icons-material/Menu"
import BusinessIcon from "@mui/icons-material/Business"
import useMediaQuery from "@mui/material/useMediaQuery"
import { useTheme } from "@mui/material/styles"
import { useState } from "react"
import { useApp } from "../../context/AppContext"

export default function TopBar() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  const { user, isAdmin, selectedDepartment, setSelectedDepartment, departments, setSidebarOpen } = useApp()
  const [anchorEl, setAnchorEl] = useState(null)

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleDepartmentChange = (event) => {
    const dept = departments.find((d) => d.id === event.target.value)
    setSelectedDepartment(dept)
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        borderBottom: "1px solid #E0E0E0",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {isMobile && (
            <IconButton onClick={() => setSidebarOpen(true)} edge="start">
              <MenuIcon />
            </IconButton>
          )}

          {/* Department Selector */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <BusinessIcon sx={{ color: "text.secondary" }} />
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <Select
                value={selectedDepartment?.id || ""}
                onChange={handleDepartmentChange}
                displayEmpty
                sx={{
                  "& .MuiSelect-select": {
                    py: 1,
                  },
                }}
              >
                {departments.map((dept) => (
                  <MenuItem key={dept.id} value={dept.id}>
                    {dept.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>

        {/* User Profile */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Chip
            label={isAdmin ? "Admin" : "User"}
            size="small"
            color={isAdmin ? "primary" : "default"}
            sx={{ fontWeight: 500 }}
          />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
            }}
            onClick={handleProfileClick}
          >
            <Avatar
              sx={{
                bgcolor: "primary.main",
                width: 36,
                height: 36,
                fontSize: 14,
              }}
            >
              {user?.name?.charAt(0) || "U"}
            </Avatar>
            {!isMobile && (
              <Typography variant="body2" color="text.primary" fontWeight={500}>
                {user?.name}
              </Typography>
            )}
          </Box>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem onClick={handleClose}>Profile</MenuItem>
            <MenuItem onClick={handleClose}>Logout</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
