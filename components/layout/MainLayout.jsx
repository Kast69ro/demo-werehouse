"use client"
import Box from "@mui/material/Box"
import Sidebar from "./Sidebar"
import TopBar from "./TopBar"
import { useApp } from "../../context/AppContext"

const DRAWER_WIDTH = 260
const COLLAPSED_WIDTH = 72

export default function MainLayout({ children }) {
  const { sidebarOpen } = useApp()

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          ml: { xs: 0, md: sidebarOpen ? `${DRAWER_WIDTH}px` : `${COLLAPSED_WIDTH}px` },
          transition: "margin 0.3s ease",
        }}
      >
        <TopBar />
        <Box sx={{ p: 3, flexGrow: 1, bgcolor: "#F8F9FA" }}>{children}</Box>
      </Box>
    </Box>
  )
}
