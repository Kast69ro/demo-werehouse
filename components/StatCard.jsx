"use client"

import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"

export default function StatCard({ title, value, icon: Icon, color = "primary.main", trend }) {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h4" fontWeight={700} color="text.primary">
              {value}
            </Typography>
            {trend && (
              <Typography variant="caption" sx={{ color: trend > 0 ? "success.main" : "error.main" }}>
                {trend > 0 ? "+" : ""}
                {trend}% from last month
              </Typography>
            )}
          </Box>
          {Icon && (
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: `${color}15`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon sx={{ color, fontSize: 28 }} />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}
