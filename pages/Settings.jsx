"use client"

import { useState } from "react"
import Box from "@mui/material/Box"
import Tabs from "@mui/material/Tabs"
import Tab from "@mui/material/Tab"
import BusinessIcon from "@mui/icons-material/Business"
import AccountTreeIcon from "@mui/icons-material/AccountTree"
import PeopleIcon from "@mui/icons-material/People"
import ComputerIcon from "@mui/icons-material/Computer"
import CategoryIcon from "@mui/icons-material/Category"
import PageHeader from "../components/common/PageHeader"
import DepartmentsSettings from "../components/settings/DepartmentsSettings"
import SubDepartmentsSettings from "../components/settings/SubDepartmentsSettings"
import EmployeesSettings from "../components/settings/EmployeesSettings"
import FixedAssetsSettings from "../components/settings/FixedAssetsSettings"
import InventorySettings from "../components/settings/InventorySettings"

function TabPanel({ children, value, index }) {
  return (
    <Box role="tabpanel" hidden={value !== index} sx={{ pt: 3 }}>
      {value === index && children}
    </Box>
  )
}

export default function Settings() {
  const [tabValue, setTabValue] = useState(0)

  return (
    <Box>
      <PageHeader title="Settings" subtitle="Manage departments, employees, and assets" breadcrumbs={["Settings"]} />

      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={tabValue}
          onChange={(_, v) => setTabValue(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            "& .MuiTab-root": {
              minHeight: 56,
            },
          }}
        >
          <Tab icon={<BusinessIcon />} iconPosition="start" label="Departments" />
          <Tab icon={<AccountTreeIcon />} iconPosition="start" label="SubDepartments" />
          <Tab icon={<PeopleIcon />} iconPosition="start" label="Employees" />
          <Tab icon={<ComputerIcon />} iconPosition="start" label="Fixed Assets" />
          <Tab icon={<CategoryIcon />} iconPosition="start" label="Inventory" />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <DepartmentsSettings />
      </TabPanel>
      <TabPanel value={tabValue} index={1}>
        <SubDepartmentsSettings />
      </TabPanel>
      <TabPanel value={tabValue} index={2}>
        <EmployeesSettings />
      </TabPanel>
      <TabPanel value={tabValue} index={3}>
        <FixedAssetsSettings />
      </TabPanel>
      <TabPanel value={tabValue} index={4}>
        <InventorySettings />
      </TabPanel>
    </Box>
  )
}
